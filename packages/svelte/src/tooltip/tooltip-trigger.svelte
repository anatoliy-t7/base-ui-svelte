<script lang="ts">
	import { getContext, hasContext } from 'svelte';
	import { useId } from '../internal/controllable.svelte.js';
	import { TOOLTIP_CONTEXT } from '../internal/context-keys.js';
	import { mergeProps } from '../internal/merge-props.js';
	import type { TooltipContext, TooltipTriggerProps } from './types.js';

	let {
		render = 'button',
		disabled = false,
		id,
		handle,
		payload,
		class: className,
		style,
		children,
		...rest
	}: TooltipTriggerProps = $props();

	const ctx = hasContext(TOOLTIP_CONTEXT) ? getContext<TooltipContext>(TOOLTIP_CONTEXT) : undefined;

	const fallbackId = useId('tooltip-trigger');
	const resolvedId = $derived(id ?? ctx?.triggerId ?? fallbackId);

	let triggerEl = $state<HTMLElement | null>(null);

	$effect(() => {
		if (!ctx) return;
		ctx.refs.trigger = triggerEl;
		return () => {
			if (ctx.refs.trigger === triggerEl) {
				ctx.refs.trigger = null;
			}
		};
	});

	// The root's `disabled` can't be overridden by the trigger's own `disabled={false}`.
	const interactionsDisabled = $derived(disabled || Boolean(ctx?.disabled));

	const isOpen = $derived(ctx?.open ?? handle?.isOpen ?? false);

	const mergedProps: Record<string, unknown> = $derived(
		mergeProps(rest, {
			id: resolvedId,
			type: render === 'button' ? 'button' : undefined,
			class: className,
			style,
			disabled: disabled || undefined,
			'aria-describedby': isOpen ? (ctx?.popupId ?? undefined) : undefined,
			'data-open': isOpen ? '' : undefined,
			'data-closed': !isOpen ? '' : undefined,
			'data-disabled': interactionsDisabled ? '' : undefined,
			onclick: () => {
				if (interactionsDisabled) return;
				if (handle && payload !== undefined) {
					handle.openWithPayload(payload);
					return;
				}
				if (handle && !ctx) {
					handle.open(resolvedId);
				}
			},
			onpointerenter: () => {
				if (interactionsDisabled || !ctx) return;
				ctx.openWithDelay('trigger-hover');
			},
			onpointerleave: () => {
				if (interactionsDisabled || !ctx) return;
				ctx.closeWithDelay('trigger-hover');
			},
			onfocus: () => {
				if (interactionsDisabled || !ctx) return;
				ctx.cancelClose();
				// Focus opens immediately (Base UI `instant: 'focus'`).
				ctx.setOpen(true, 'trigger-focus');
			},
			onblur: () => {
				if (interactionsDisabled || !ctx) return;
				ctx.closeWithDelay('trigger-focus');
			},
		}),
	);
</script>

<svelte:element
	this={render}
	{...mergedProps}
	bind:this={triggerEl}
	style={typeof mergedProps.style === 'string' ? mergedProps.style : undefined}
>
	{#if children}
		{@render children()}
	{/if}
</svelte:element>
