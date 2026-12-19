<script lang="ts">
	import { getContext } from 'svelte';
	import { SELECT_CONTEXT } from '../internal/context-keys.js';
	import { mergeProps } from '../internal/merge-props.js';
	import type { SelectContext, SelectEmptyProps } from './types.js';

	let { class: className, style, children, ...rest }: SelectEmptyProps = $props();

	const ctx = getContext<SelectContext>(SELECT_CONTEXT);

	if (!ctx.filter) {
		throw new Error('base-ui-svelte: <Select.Empty> must be used inside <Select.FilterProvider>.');
	}

	// Registered items are known after mount; render the message only when none match.
	const empty = $derived(ctx.getVisibleItems().length === 0);

	const mergedProps: Record<string, unknown> = $derived(
		mergeProps(rest, {
			role: 'status',
			class: className,
			style,
			'aria-live': 'polite',
			'aria-atomic': 'true',
			'data-empty': empty ? '' : undefined,
		}),
	);
</script>

<!-- The live region stays mounted so screen readers announce its content. -->
<div {...mergedProps} style={typeof mergedProps.style === 'string' ? mergedProps.style : undefined}>
	{#if empty && children}
		{@render children()}
	{/if}
</div>
