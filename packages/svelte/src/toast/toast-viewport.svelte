<script lang="ts">
	import { getContext, setContext } from 'svelte';
	import { TOAST_CONTEXT, TOAST_VIEWPORT_CONTEXT } from '../internal/context-keys.js';
	import { mergeProps } from '../internal/merge-props.js';
	import type { ToastContext, ToastViewportContext, ToastViewportProps } from './types.js';

	let { class: className, style, children, ...rest }: ToastViewportProps = $props();

	const ctx = getContext<ToastContext>(TOAST_CONTEXT);

	let viewportEl = $state<HTMLElement | null>(null);
	let markedReadyForMouseLeave = false;

	const frontmostHeight = $derived(ctx.getFrontmostHeight());
	const expanded = $derived(ctx.expanded);
	const hasEndingToasts = $derived(ctx.toasts.some((toast) => toast.transitionStatus === 'ending'));

	function flushMouseLeave(): void {
		if (hasEndingToasts || !markedReadyForMouseLeave) return;
		ctx.setHovering(false);
		markedReadyForMouseLeave = false;
	}

	$effect(() => {
		hasEndingToasts;
		flushMouseLeave();
	});

	// When the hovered toast is removed (e.g. closed with the pointer), the browser
	// may not send `mouseleave` from the viewport. Collapse on the next pointer move
	// outside it.
	let pointerInside = false;
	$effect(() => {
		if (!viewportEl) return;
		const el = viewportEl;
		function handlePointerMove(event: PointerEvent): void {
			if (!pointerInside) return;
			const target = event.target;
			if (target instanceof Node && el.contains(target)) return;
			pointerInside = false;
			markedReadyForMouseLeave = true;
			flushMouseLeave();
		}
		document.addEventListener('pointermove', handlePointerMove);
		return () => document.removeEventListener('pointermove', handlePointerMove);
	});

	// Element focused before focus entered the viewport, so closing a toast that
	// holds focus (e.g. via its close button) doesn't drop focus to `<body>`.
	let focusReturnTarget: HTMLElement | null = null;

	function restoreFocus(): void {
		const target = focusReturnTarget;
		focusReturnTarget = null;
		if (!target || !target.isConnected || target.closest('[hidden],[inert]')) return;
		target.focus({ preventScroll: true });
	}

	setContext(TOAST_VIEWPORT_CONTEXT, { restoreFocus } satisfies ToastViewportContext);

	$effect(() => {
		if (!viewportEl || ctx.toasts.length === 0) return;

		function handleWindowBlur(event: FocusEvent): void {
			if (event.target !== window) return;
			ctx.setWindowFocused(false);
		}

		function handleWindowFocus(event: FocusEvent): void {
			if (event.relatedTarget) return;
			ctx.setWindowFocused(true);
		}

		function handleGlobalKeyDown(event: KeyboardEvent): void {
			if (event.key !== 'F6' || event.target === viewportEl) return;
			event.preventDefault();
			viewportEl?.focus({ preventScroll: true });
			ctx.pauseTimers();
			ctx.setFocused(true);
		}

		window.addEventListener('blur', handleWindowBlur, true);
		window.addEventListener('focus', handleWindowFocus, true);
		window.addEventListener('keydown', handleGlobalKeyDown);

		return () => {
			window.removeEventListener('blur', handleWindowBlur, true);
			window.removeEventListener('focus', handleWindowFocus, true);
			window.removeEventListener('keydown', handleGlobalKeyDown);
		};
	});

	const cssVars = $derived(frontmostHeight ? `--toast-frontmost-height: ${frontmostHeight}px` : '');

	const mergedStyle = $derived(
		[cssVars, typeof style === 'string' ? style : ''].filter(Boolean).join('; ') || undefined,
	);

	const viewportProps: Record<string, unknown> = $derived(
		mergeProps(rest, {
			role: 'region',
			tabindex: -1,
			'aria-live': 'polite',
			'aria-atomic': false,
			'aria-relevant': 'additions text',
			'aria-label': 'Notifications',
			class: className,
			style: mergedStyle,
			'data-expanded': expanded ? '' : undefined,
			onmouseenter: () => {
				pointerInside = true;
				markedReadyForMouseLeave = false;
				ctx.setHovering(true);
			},
			onmousemove: () => {
				pointerInside = true;
				markedReadyForMouseLeave = false;
				ctx.setHovering(true);
			},
			onmouseleave: () => {
				pointerInside = false;
				markedReadyForMouseLeave = true;
				flushMouseLeave();
			},
			onfocusin: (event: FocusEvent) => {
				const from = event.relatedTarget;
				if (from instanceof HTMLElement && !viewportEl?.contains(from)) {
					focusReturnTarget = from;
				}
				ctx.setFocused(true);
			},
			onfocusout: (event: FocusEvent) => {
				const next = event.relatedTarget;
				if (next instanceof Node && viewportEl?.contains(next)) return;
				ctx.setFocused(false);
			},
		}),
	);
</script>

<div
	{...viewportProps}
	bind:this={viewportEl}
	style={typeof viewportProps.style === 'string' ? viewportProps.style : undefined}
>
	{#if children}
		{@render children()}
	{/if}
</div>
