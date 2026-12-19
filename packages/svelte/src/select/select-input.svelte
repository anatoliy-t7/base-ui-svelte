<script lang="ts">
	import { getContext } from 'svelte';
	import { SELECT_CONTEXT } from '../internal/context-keys.js';
	import { mergeProps } from '../internal/merge-props.js';
	import type { SelectContext, SelectFilterContext, SelectInputProps } from './types.js';

	let { class: className, style, ...rest }: SelectInputProps = $props();

	const ctx = getContext<SelectContext>(SELECT_CONTEXT);

	function requireFilter(): SelectFilterContext {
		if (!ctx.filter) {
			throw new Error(
				'base-ui-svelte: <Select.Input> must be used inside <Select.FilterProvider>.',
			);
		}
		return ctx.filter;
	}

	const filter = requireFilter();

	let inputEl = $state<HTMLInputElement | null>(null);

	$effect(() => {
		filter.input = inputEl;
		return () => {
			if (filter.input === inputEl) filter.input = null;
		};
	});

	// Move focus into the search field when the popup opens. Wait a frame: the portal
	// moves the popup after mount, which would drop focus set synchronously.
	$effect(() => {
		if (!ctx.open || !inputEl) return;
		const el = inputEl;
		const frame = requestAnimationFrame(() => {
			el.focus({ preventScroll: true });
		});
		return () => cancelAnimationFrame(frame);
	});

	function moveHighlight(delta: number): void {
		const visible = ctx.getVisibleItems();
		if (visible.length === 0) return;
		const currentIndex = visible.findIndex((item) => item.value === ctx.highlighted);
		let nextIndex: number;
		if (currentIndex === -1) {
			nextIndex = delta > 0 ? 0 : visible.length - 1;
		} else {
			nextIndex = currentIndex + delta;
			if (filter.autoHighlight) {
				// With auto-highlight, arrows wrap within the list.
				nextIndex = (nextIndex + visible.length) % visible.length;
			} else if (nextIndex < 0 || nextIndex >= visible.length) {
				// Stepping off the list returns to the input.
				ctx.setHighlighted(null, 'keyboard');
				return;
			}
		}
		ctx.setHighlighted(visible[nextIndex]?.value ?? null, 'keyboard');
	}

	function onKeyDown(event: KeyboardEvent): void {
		if (event.isComposing) return;
		switch (event.key) {
			case 'ArrowDown':
				event.preventDefault();
				moveHighlight(1);
				break;
			case 'ArrowUp':
				event.preventDefault();
				moveHighlight(-1);
				break;
			case 'Home':
			case 'End': {
				// With text, Home/End move the caret.
				if (filter.query !== '') break;
				event.preventDefault();
				const visible = ctx.getVisibleItems();
				const target = event.key === 'Home' ? visible[0] : visible[visible.length - 1];
				if (target) ctx.setHighlighted(target.value, 'keyboard');
				break;
			}
			case 'Enter': {
				// Never submit a surrounding form or reach ancestor handlers from the search field.
				event.preventDefault();
				event.stopPropagation();
				const highlighted = ctx.highlighted;
				if (highlighted == null || ctx.readOnly) break;
				if (!ctx.isItemVisible(highlighted)) break;
				ctx.selectItem(highlighted, event);
				break;
			}
			case ' ': {
				// Space types into a non-empty query; in an empty one it selects the highlighted item.
				if (filter.query !== '') break;
				event.preventDefault();
				const highlighted = ctx.highlighted;
				if (highlighted == null || ctx.readOnly) break;
				ctx.selectItem(highlighted, event);
				break;
			}
			case 'Escape':
				event.preventDefault();
				ctx.setOpen(false, 'escape-key');
				break;
			case 'Tab':
				ctx.setOpen(false, 'imperative-action');
				break;
		}
	}

	const activeDescendant = $derived(
		ctx.open && ctx.highlighted != null && ctx.isItemVisible(ctx.highlighted)
			? ctx.getItemId(ctx.highlighted)
			: undefined,
	);

	const mergedProps: Record<string, unknown> = $derived(
		mergeProps(rest, {
			id: filter.inputId,
			type: 'text',
			role: 'searchbox',
			class: className,
			style,
			autocomplete: 'off',
			spellcheck: false,
			disabled: ctx.disabled || undefined,
			'aria-controls': ctx.listId,
			'aria-activedescendant': activeDescendant,
			'data-disabled': ctx.disabled ? '' : undefined,
			oninput: (event: Event) => {
				const target = event.currentTarget;
				if (!(target instanceof HTMLInputElement)) return;
				filter.setQuery(target.value, { reason: 'input-change', event });
			},
			onkeydown: onKeyDown,
		}),
	);
</script>

<input
	{...mergedProps}
	bind:this={inputEl}
	value={filter.query}
	style={typeof mergedProps.style === 'string' ? mergedProps.style : undefined}
/>
