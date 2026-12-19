<script lang="ts">
	import { getContext, hasContext, setContext, untrack } from 'svelte';
	import { createControllableOpen, useId } from '../internal/controllable.svelte.js';
	import { SELECT_CONTEXT, SELECT_FILTER_CONTEXT } from '../internal/context-keys.js';
	import { createPresence } from '../internal/presence.svelte.js';
	import { mergeProps } from '../internal/merge-props.js';
	import type {
		SelectCollectionItem,
		SelectContext,
		SelectFilterContext,
		SelectHighlightReason,
		SelectItemEntry,
		SelectRefs,
		SelectRootProps,
		SelectValue,
	} from './types.js';

	let {
		value = $bindable(undefined),
		defaultValue,
		onValueChange,
		open = $bindable(undefined),
		defaultOpen = false,
		onOpenChange,
		onOpenChangeComplete,
		disabled = false,
		readOnly = false,
		required = false,
		form,
		autoComplete,
		highlightItemOnHover = true,
		itemToStringLabel,
		itemToStringValue,
		isItemEqualToValue,
		name,
		multiple = false,
		modal = true,
		items: itemsProp,
		onItemHighlighted,
		class: className,
		style,
		id = useId('select'),
		children,
		...rest
	}: SelectRootProps = $props();

	// Present when wrapped in `Select.FilterProvider`.
	const filterCtx = hasContext(SELECT_FILTER_CONTEXT)
		? getContext<SelectFilterContext>(SELECT_FILTER_CONTEXT)
		: undefined;

	const resolvedDefaultValue = $derived(
		defaultValue !== undefined ? defaultValue : multiple ? [] : null,
	);

	const openState = createControllableOpen({
		getOpen: () => open,
		getDefaultOpen: () => defaultOpen,
		onOpenChange: (next, eventDetails) => {
			onOpenChange?.(next, eventDetails);
		},
		setOpenProp: (next) => {
			open = next;
		},
	});

	let uncontrolledValue = $state<SelectValue | undefined>(undefined);
	let registeredItems = $state<SelectItemEntry[]>([]);
	let highlighted = $state<string | null>(null);
	let labelCache = $state<Record<string, string>>({});

	const isValueControlled = $derived(value !== undefined);
	const currentValue = $derived(
		value !== undefined ? value : (uncontrolledValue ?? resolvedDefaultValue),
	);

	const collectionItems = $derived.by((): ReadonlyArray<SelectCollectionItem> => {
		if (!itemsProp) return [];
		return itemsProp.map((item) => ({
			value: item.value,
			label: item.label ?? item.value,
		}));
	});

	const presence = createPresence(() => openState.open);

	let lastReportedOpen: boolean | undefined = undefined;
	let hasSyncedComplete = false;

	$effect(() => {
		const present = presence.isPresent;
		const ending = presence.isEnding;
		const starting = presence.isStarting;
		const openNow = openState.open;

		if (!hasSyncedComplete) {
			hasSyncedComplete = true;
			lastReportedOpen = openNow;
			return;
		}

		if (openNow && present && !starting) {
			if (lastReportedOpen !== true) {
				lastReportedOpen = true;
				onOpenChangeComplete?.(true);
			}
			return;
		}
		if (!openNow && !present && !ending) {
			if (lastReportedOpen !== false) {
				lastReportedOpen = false;
				onOpenChangeComplete?.(false);
			}
		}
	});

	const refs: SelectRefs = {
		trigger: null,
		popup: null,
		positioner: null,
		list: null,
		arrow: null,
	};

	const triggerId = useId('select-trigger');
	const listId = useId('select-list');
	let labelId = $state<string | undefined>(undefined);

	function getSelectedValues(): string[] {
		if (currentValue == null) return [];
		if (Array.isArray(currentValue)) return [...currentValue];
		return [currentValue];
	}

	function valuesEqual(a: string, b: string): boolean {
		if (isItemEqualToValue) return isItemEqualToValue(a, b);
		return Object.is(a, b);
	}

	function isSelected(itemValue: string): boolean {
		return getSelectedValues().some((entry) => valuesEqual(entry, itemValue));
	}

	function getLabelForValue(itemValue: string): string {
		if (itemToStringLabel) return itemToStringLabel(itemValue);
		const registered = registeredItems.find((item) => item.value === itemValue);
		if (registered?.label && registered.label !== itemValue) return registered.label;
		if (labelCache[itemValue]) return labelCache[itemValue];
		const collection = collectionItems.find((item) => item.value === itemValue);
		if (collection) return collection.label;
		return registered?.label ?? itemValue;
	}

	function getFormValue(itemValue: string): string {
		if (itemToStringValue) return itemToStringValue(itemValue);
		return itemValue;
	}

	function setValue(next: SelectValue, event: Event): void {
		if (disabled || readOnly) return;
		if (isValueControlled) {
			value = next;
		} else {
			uncontrolledValue = next;
		}
		onValueChange?.(next, event);
	}

	function setHighlighted(next: string | null, reason: SelectHighlightReason = 'none'): void {
		if (highlighted === next) return;
		highlighted = next;
		onItemHighlighted?.(next, { reason });
	}

	function setOpen(
		next: boolean,
		reason: Parameters<SelectContext['setOpen']>[1],
		highlight?: 'first' | 'last',
	): void {
		if (disabled && next) return;
		if (!next && filterCtx) {
			// The filter input lives in the popup; return focus to the trigger before it unmounts.
			const active = document.activeElement;
			if (active instanceof Node && refs.popup?.contains(active)) {
				refs.trigger?.focus();
			}
		}
		openState.setOpen(next, reason);
		pendingHighlight = null;
		if (next) {
			const visible = getVisibleItems();
			if (visible.length === 0 && highlight && (filterCtx || highlight === 'last')) {
				// Items register after the popup mounts; apply the keyboard highlight then.
				pendingHighlight = highlight;
				return;
			}
			applyOpenHighlight(visible, highlight ?? 'first');
		} else {
			setHighlighted(null);
		}
	}

	let pendingHighlight = $state<'first' | 'last' | null>(null);

	function applyOpenHighlight(visible: SelectItemEntry[], highlight: 'first' | 'last'): void {
		// Anchor highlight to the first selected item in rendered order.
		const firstSelected = visible.find((item) => isSelected(item.value));
		const fallback = highlight === 'last' ? visible[visible.length - 1] : visible[0];
		setHighlighted(firstSelected?.value ?? fallback?.value ?? null, 'keyboard');
	}

	$effect(() => {
		const highlight = pendingHighlight;
		if (!highlight || !openState.open) return;
		const visible = getVisibleItems();
		if (visible.length === 0) return;
		untrack(() => {
			pendingHighlight = null;
			applyOpenHighlight(visible, highlight);
		});
	});

	function registerItem(itemId: string, itemValue: string, element: HTMLElement): () => void {
		queueMicrotask(() => {
			if (registeredItems.some((item) => item.id === itemId)) return;
			registeredItems.push({
				id: itemId,
				value: itemValue,
				label: labelCache[itemValue] ?? itemValue,
				element,
			});
		});
		return () => {
			registeredItems = registeredItems.filter((item) => item.id !== itemId);
		};
	}

	function setItemLabel(itemValue: string, label: string): void {
		const entry = registeredItems.find((item) => item.value === itemValue);
		if (entry && entry.label !== label) {
			entry.label = label;
		}
		if (labelCache[itemValue] !== label) {
			labelCache = { ...labelCache, [itemValue]: label };
		}
	}

	function getItemId(itemValue: string): string {
		return `${listId}-option-${itemValue}`;
	}

	function getVisibleItems(): SelectItemEntry[] {
		if (!filterCtx) return registeredItems;
		return registeredItems.filter((item) => filterCtx.matches(item.label));
	}

	function isItemVisible(itemValue: string): boolean {
		if (!filterCtx) return true;
		const entry = registeredItems.find((item) => item.value === itemValue);
		if (!entry) return filterCtx.matches(getLabelForValue(itemValue));
		return filterCtx.matches(entry.label);
	}

	// Keep the highlight in step with the filter query while open.
	let previousQuery = untrack(() => filterCtx?.query ?? '');
	$effect(() => {
		if (!filterCtx) return;
		const query = filterCtx.query;
		if (query === previousQuery) return;
		previousQuery = query;
		untrack(() => {
			if (!openState.open) return;
			const visible = getVisibleItems();
			const auto = filterCtx.autoHighlight;
			if (auto === 'always' || (auto && query.trim() !== '')) {
				setHighlighted(visible[0]?.value ?? null, 'filter');
				return;
			}
			if (highlighted != null && !visible.some((item) => item.value === highlighted)) {
				setHighlighted(null, 'filter');
			}
		});
	});

	// Reset the query once the popup finishes closing.
	let hasOpened = false;
	$effect(() => {
		if (!filterCtx) return;
		if (openState.open) hasOpened = true;
		if (!hasOpened || openState.open || presence.isPresent) return;
		if (untrack(() => filterCtx.query) === '') return;
		untrack(() => filterCtx.setQuery('', { reason: 'popup-close' }));
	});

	function getSelectedLabel(): string | null {
		const selected = getSelectedValues();
		if (selected.length === 0) return null;
		if (selected.length === 1) {
			const only = selected[0];
			return only != null ? getLabelForValue(only) : null;
		}
		return selected.map((entry) => getLabelForValue(entry)).join(', ');
	}

	function selectItem(itemValue: string, event: Event): void {
		if (readOnly) return;
		if (multiple) {
			const selected = getSelectedValues();
			const next = selected.includes(itemValue)
				? selected.filter((entry) => entry !== itemValue)
				: [...selected, itemValue];
			setValue(next, event);
			// Multiple filterable selects stay open, clear the query and keep the item highlighted.
			if (filterCtx && filterCtx.query !== '') {
				filterCtx.setQuery('', { reason: 'input-clear', isItemPress: true, event });
				setHighlighted(itemValue);
			}
			return;
		}
		setValue(itemValue, event);
		setOpen(false, 'imperative-action');
	}

	setContext(SELECT_CONTEXT, {
		get value() {
			return currentValue;
		},
		setValue,
		get open() {
			return openState.open;
		},
		setOpen,
		registerItem,
		setItemLabel,
		get highlighted() {
			return highlighted;
		},
		setHighlighted,
		get items() {
			return registeredItems;
		},
		getVisibleItems,
		isItemVisible,
		get filter() {
			return filterCtx;
		},
		getItemId,
		triggerId,
		listId,
		get labelId() {
			return labelId;
		},
		setLabelId: (next) => {
			labelId = next;
		},
		refs,
		presence,
		get disabled() {
			return disabled;
		},
		get readOnly() {
			return readOnly;
		},
		get required() {
			return required;
		},
		get form() {
			return form;
		},
		get highlightItemOnHover() {
			return highlightItemOnHover;
		},
		get name() {
			return name;
		},
		get multiple() {
			return multiple;
		},
		get modal() {
			return modal;
		},
		isSelected,
		getSelectedValues,
		getSelectedLabel,
		getLabelForValue,
		get collectionItems() {
			return collectionItems;
		},
		selectItem,
	} satisfies SelectContext);

	const rootProps: Record<string, unknown> = $derived(
		mergeProps(rest, {
			id,
			class: className,
			style,
			'data-open': openState.open ? '' : undefined,
			'data-closed': !openState.open ? '' : undefined,
			'data-disabled': disabled ? '' : undefined,
		}),
	);

	const selectedValues = $derived(getSelectedValues());
	const serializedValue = $derived((currentValue as string | null) ?? '');
</script>

<div {...rootProps} style={typeof rootProps.style === 'string' ? rootProps.style : undefined}>
	{#if children}
		{@render children({ value: currentValue, open: openState.open, disabled })}
	{/if}

	{#if name && !disabled}
		{#if multiple}
			{#each selectedValues as selectedValue (selectedValue)}
				<input
					type="hidden"
					{form}
					{required}
					autocomplete={autoComplete}
					{name}
					value={getFormValue(selectedValue)}
				/>
			{/each}
		{:else}
			<input
				type="hidden"
				{form}
				{required}
				autocomplete={autoComplete}
				{name}
				value={currentValue == null
					? ''
					: Array.isArray(currentValue)
						? currentValue.map(getFormValue).join(',')
						: getFormValue(currentValue)}
			/>
		{/if}
	{/if}
</div>
