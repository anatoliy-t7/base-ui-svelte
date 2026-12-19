/**
 * Module-level stack of open dismissable layers (popups, dialogs, menus, …).
 *
 * Layers are ordered by when they opened. Used so Escape closes only the
 * topmost layer and presses inside a layer opened later don't count as
 * outside presses for the layers beneath it.
 */

type LayerEntry = {
	readonly order: number;
	readonly getElements: () => Array<HTMLElement | null | undefined>;
	readonly handlesEscape: () => boolean;
};

let orderCounter = 0;
const layers: LayerEntry[] = [];

export type Layer = {
	/** Opening order; higher opened later. */
	readonly order: number;
	/** Whether no Escape-handling layer opened after this one is still open. */
	isTopmost(): boolean;
	unregister(): void;
};

export function registerLayer(
	getElements: () => Array<HTMLElement | null | undefined>,
	handlesEscape: () => boolean = () => true,
): Layer {
	orderCounter += 1;
	const entry: LayerEntry = { order: orderCounter, getElements, handlesEscape };
	layers.push(entry);

	return {
		order: entry.order,
		isTopmost() {
			for (let i = layers.length - 1; i >= 0; i -= 1) {
				const layer = layers[i];
				if (!layer) continue;
				if (layer === entry) return true;
				if (layer.handlesEscape()) return false;
			}
			return true;
		},
		unregister() {
			const index = layers.indexOf(entry);
			if (index !== -1) layers.splice(index, 1);
		},
	};
}

/** Whether `target` is inside any open layer that opened after `order`. */
export function isInsideLaterLayer(order: number, target: Node): boolean {
	for (const layer of layers) {
		if (layer.order <= order) continue;
		for (const el of layer.getElements()) {
			if (el?.contains(target)) return true;
		}
	}
	return false;
}
