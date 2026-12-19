<script lang="ts">
	import { getContext } from 'svelte';
	import { SELECT_CONTEXT } from '../internal/context-keys.js';
	import { mergeProps } from '../internal/merge-props.js';
	import type { SelectClearProps, SelectContext } from './types.js';

	let { class: className, style, children, ...rest }: SelectClearProps = $props();

	const ctx = getContext<SelectContext>(SELECT_CONTEXT);

	if (!ctx.filter) {
		throw new Error('base-ui-svelte: <Select.Clear> must be used inside <Select.FilterProvider>.');
	}
	const filter = ctx.filter;

	const mergedProps: Record<string, unknown> = $derived(
		mergeProps(rest, {
			type: 'button',
			class: className,
			style,
			// Clears the query text, not the selected value. Not focusable and hidden from AT:
			// the search field already supports clearing with the keyboard.
			tabindex: -1,
			'aria-hidden': 'true',
			disabled: ctx.disabled || undefined,
			'data-disabled': ctx.disabled ? '' : undefined,
			onclick: (event: MouseEvent) => {
				filter.setQuery('', { reason: 'clear-press', event });
				filter.input?.focus({ preventScroll: true });
			},
		}),
	);
</script>

{#if filter.query !== ''}
	<button
		{...mergedProps}
		style={typeof mergedProps.style === 'string' ? mergedProps.style : undefined}
	>
		{#if children}
			{@render children()}
		{:else}
			×
		{/if}
	</button>
{/if}
