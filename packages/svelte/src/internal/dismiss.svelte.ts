import { isInsideLaterLayer, registerLayer } from './layers.js';

export type DismissOptions = {
	readonly enabled: boolean;
	readonly refs: () => Array<HTMLElement | null | undefined>;
	readonly onDismiss: (event: Event) => void;
	readonly dismissOnEscape?: boolean;
	readonly dismissOnOutsidePress?: boolean;
};

/**
 * Listens for Escape and pointer-down outside the provided refs.
 *
 * - Escape closes only the topmost open layer, and is ignored while an IME
 *   composition is active or when a popup already handled it (`defaultPrevented`).
 * - Presses inside layers opened later (e.g. a dialog opened from a popover)
 *   are not outside presses.
 * - Presses whose propagation is stopped before reaching their target are ignored.
 */
export function createDismiss(options: DismissOptions) {
	$effect(() => {
		if (!options.enabled) return;

		const layer = registerLayer(
			() => options.refs(),
			() => options.dismissOnEscape !== false,
		);

		const onKeyDown = (event: KeyboardEvent) => {
			if (event.key !== 'Escape') return;
			if (options.dismissOnEscape === false) return;
			// Escape cancels an active IME composition; don't also dismiss.
			if (event.isComposing || event.keyCode === 229) return;
			// A popup's own key handler (or a nested layer) already handled it.
			if (event.defaultPrevented) return;
			if (!layer.isTopmost()) return;
			event.preventDefault();
			options.onDismiss(event);
		};

		const isOutside = (target: Node): boolean => {
			const elements = options.refs().filter((el): el is HTMLElement => el != null);
			if (elements.some((el) => el.contains(target))) return false;
			if (isInsideLaterLayer(layer.order, target)) return false;
			return true;
		};

		let pending: { target: EventTarget; listener: (event: Event) => void } | null = null;

		const clearPending = () => {
			if (pending) {
				pending.target.removeEventListener('pointerdown', pending.listener);
				pending = null;
			}
		};

		const onPointerDownCapture = (event: PointerEvent) => {
			if (options.dismissOnOutsidePress === false) return;
			// A previous press may have been stopped before reaching its target.
			clearPending();

			const target = event.target;
			if (!(target instanceof Node)) return;

			// Presses on the document itself can't get a target-phase listener.
			if (!(target instanceof Element)) {
				if (isOutside(target)) options.onDismiss(event);
				return;
			}

			// Run the check only if the press reaches its target, so presses that
			// another capture listener stops are ignored.
			const listener = (targetEvent: Event) => {
				if (targetEvent !== event) return;
				clearPending();
				if (!options.enabled) return;
				if (isOutside(target)) options.onDismiss(event);
			};
			pending = { target, listener };
			target.addEventListener('pointerdown', listener, { once: true });
		};

		document.addEventListener('keydown', onKeyDown);
		document.addEventListener('pointerdown', onPointerDownCapture, true);

		return () => {
			clearPending();
			layer.unregister();
			document.removeEventListener('keydown', onKeyDown);
			document.removeEventListener('pointerdown', onPointerDownCapture, true);
		};
	});
}
