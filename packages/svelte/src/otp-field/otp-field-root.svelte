<script lang="ts">
	import { setContext, untrack } from 'svelte';
	import { useId } from '../internal/controllable.svelte.js';
	import { OTP_FIELD_CONTEXT } from '../internal/context-keys.js';
	import { mergeProps } from '../internal/merge-props.js';
	import type { OtpFieldContext, OtpFieldRootProps } from './types.js';

	let {
		length = 6,
		value = $bindable(undefined),
		defaultValue = '',
		onValueChange,
		onComplete,
		disabled = false,
		type: typeProp = 'text',
		pattern,
		autoFocus = false,
		autoSubmit = false,
		mask = false,
		validationType,
		normalizeValue,
		onValueInvalid,
		readOnly = false,
		required = false,
		form,
		name,
		class: className,
		style,
		id = useId('otp-field'),
		children,
		...rest
	}: OtpFieldRootProps = $props();

	const resolvedType = $derived(mask === true || typeof mask === 'string' ? 'password' : typeProp);

	let rootEl: HTMLDivElement | undefined = $state();

	let uncontrolledValue = $state<string | undefined>(undefined);
	let nextIndex = 0;
	const elements: (HTMLInputElement | null)[] = [];

	const isValueControlled = $derived(value !== undefined);
	const currentValue = $derived(value !== undefined ? value : (uncontrolledValue ?? defaultValue));

	const slots = $derived.by(() => {
		const chars = currentValue.split('');
		return Array.from({ length }, (_, i) => chars[i] ?? '');
	});

	function isAllowedChar(char: string): boolean {
		if (!char) return true;
		if (pattern) {
			try {
				const ok = new RegExp(`^(?:${pattern})$`).test(char);
				if (!ok) onValueInvalid?.({ value: char, reason: 'pattern' });
				return ok;
			} catch {
				return true;
			}
		}
		const mode = validationType ?? 'numeric';
		if (mode === 'none') return true;
		if (mode === 'alphanumeric') {
			const ok = /^[a-zA-Z0-9]$/.test(char);
			if (!ok) onValueInvalid?.({ value: char, reason: 'validation-type' });
			return ok;
		}
		const ok = /^\d$/.test(char);
		if (!ok) onValueInvalid?.({ value: char, reason: 'validation-type' });
		return ok;
	}

	function writeValue(next: string, event: Event): void {
		if (disabled || readOnly) return;
		const normalized = normalizeValue ? normalizeValue(next) : next;
		const clipped = normalized.slice(0, length);
		if (isValueControlled) {
			value = clipped;
		} else {
			uncontrolledValue = clipped;
		}
		onValueChange?.(clipped, event);
		if (clipped.length === length) {
			onComplete?.(clipped);
			if (autoSubmit && rootEl) {
				// The `form` attribute wins over the ancestor form, like native form ownership.
				const formEl = (form ? document.getElementById(form) : null) ?? rootEl.closest('form');
				if (formEl instanceof HTMLFormElement) {
					formEl.requestSubmit();
				}
			}
		}
	}

	function slotsToValue(nextSlots: string[]): string {
		return nextSlots.join('').slice(0, length);
	}

	function setSlot(index: number, char: string, event: Event): void {
		if (disabled || readOnly || index < 0 || index >= length) return;
		const nextChar = char.slice(-1);
		if (nextChar && !isAllowedChar(nextChar)) return;
		const nextSlots = [...slots];
		nextSlots[index] = nextChar;
		writeValue(slotsToValue(nextSlots), event);
		if (nextChar && index < length - 1) {
			focusSlot(index + 1);
		}
	}

	function clearSlot(index: number, event: Event): void {
		if (disabled || readOnly || index < 0 || index >= length) return;
		const nextSlots = [...slots];
		if (nextSlots[index]) {
			nextSlots[index] = '';
			writeValue(slotsToValue(nextSlots), event);
			return;
		}
		if (index > 0) {
			nextSlots[index - 1] = '';
			writeValue(slotsToValue(nextSlots), event);
			focusSlot(index - 1);
		}
	}

	function focusSlot(index: number): void {
		const el = elements[index];
		el?.focus();
		el?.select();
	}

	function handlePaste(index: number, text: string, event: Event): void {
		if (disabled || readOnly) return;
		const chars = [...text].filter((char) => isAllowedChar(char));
		if (chars.length === 0) return;
		const nextSlots = [...slots];
		let cursor = index;
		for (const char of chars) {
			if (cursor >= length) break;
			nextSlots[cursor] = char;
			cursor += 1;
		}
		writeValue(slotsToValue(nextSlots), event);
		const focusIndex = Math.min(cursor, length - 1);
		focusSlot(focusIndex);
	}

	// When the value shrinks from outside (e.g. cleared after a rejected code) while a
	// slot past the first empty one has focus, move focus to the first empty slot.
	// Focus is never pulled into the field from elsewhere.
	let previousLength = untrack(() => currentValue.length);
	$effect(() => {
		const nextLength = currentValue.length;
		const shrank = nextLength < previousLength;
		previousLength = nextLength;
		if (!shrank) return;
		const firstEmpty = Math.min(nextLength, length - 1);
		const focusedIndex = elements.findIndex((el) => el != null && el === document.activeElement);
		if (focusedIndex > firstEmpty) {
			focusSlot(firstEmpty);
		}
	});

	function registerInput(): number {
		const index = nextIndex;
		nextIndex += 1;
		return index;
	}

	function registerElement(index: number, element: HTMLInputElement | null): void {
		elements[index] = element;
	}

	setContext(OTP_FIELD_CONTEXT, {
		get value() {
			return currentValue;
		},
		get slots() {
			return slots;
		},
		get length() {
			return length;
		},
		get disabled() {
			return disabled;
		},
		get readOnly() {
			return readOnly;
		},
		get type() {
			return resolvedType;
		},
		get mask() {
			return mask;
		},
		get pattern() {
			return pattern;
		},
		get autoFocus() {
			return autoFocus;
		},
		get name() {
			return name;
		},
		registerInput,
		setSlot,
		clearSlot,
		focusSlot,
		handlePaste,
		registerElement,
	} satisfies OtpFieldContext);

	const rootProps: Record<string, unknown> = $derived(
		mergeProps(rest, {
			id,
			class: className,
			style,
			role: 'group',
			'data-disabled': disabled ? '' : undefined,
		}),
	);
</script>

<div
	bind:this={rootEl}
	{...rootProps}
	style={typeof rootProps.style === 'string' ? rootProps.style : undefined}
>
	{#if children}
		{@render children({ value: currentValue, disabled })}
	{/if}
	{#if name && !disabled}
		<input type="hidden" {form} {required} {name} value={currentValue} />
	{/if}
</div>
