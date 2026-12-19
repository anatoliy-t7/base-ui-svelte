import type { DrawerSnapPoint, DrawerSwipeDirection } from './types.js';

const DISMISS_PROGRESS = 0.3;
const OPEN_PROGRESS = 0.25;
const VELOCITY_THRESHOLD = 0.5;
const RUBBER_BAND = 0.15;
/** Minimum axis movement before a snap-point swipe is attributed. */
const DIRECTION_ATTRIBUTION_PX = 8;

export { DISMISS_PROGRESS, OPEN_PROGRESS, VELOCITY_THRESHOLD, DIRECTION_ATTRIBUTION_PX };

export function axisDelta(direction: DrawerSwipeDirection, dx: number, dy: number): number {
	switch (direction) {
		case 'down':
			return dy;
		case 'up':
			return -dy;
		case 'right':
			return dx;
		case 'left':
			return -dx;
	}
}

export function signedMovement(
	direction: DrawerSwipeDirection,
	delta: number,
): { movementX: number; movementY: number } {
	switch (direction) {
		case 'down':
			return { movementX: 0, movementY: delta };
		case 'up':
			return { movementX: 0, movementY: -delta };
		case 'right':
			return { movementX: delta, movementY: 0 };
		case 'left':
			return { movementX: -delta, movementY: 0 };
	}
}

export function dismissSize(el: HTMLElement, direction: DrawerSwipeDirection): number {
	const rect = el.getBoundingClientRect();
	const size = direction === 'left' || direction === 'right' ? rect.width : rect.height;
	return Math.max(size, 1);
}

export function swipeStrength(progress: number): number {
	const clamped = Math.min(1, Math.max(0, progress));
	return 1 - Math.pow(clamped, 2);
}

/**
 * Apply resistance for positive progress and a light rubber-band past 0.
 * Returns applied delta (px) and normalized progress (0–1, never negative).
 */
export function applySwipeResistance(
	rawDelta: number,
	size: number,
): { delta: number; progress: number } {
	if (rawDelta >= 0) {
		const progress = Math.min(1, rawDelta / size);
		const strength = swipeStrength(progress);
		const resisted = rawDelta * strength;
		return {
			delta: resisted,
			progress: Math.min(1, resisted / size),
		};
	}

	const overscroll = Math.abs(rawDelta);
	const band = Math.min(overscroll * RUBBER_BAND, size * RUBBER_BAND);
	return { delta: -band, progress: 0 };
}

export function resolveSnapFraction(point: DrawerSnapPoint, size: number): number {
	if (typeof point === 'number') {
		if (point <= 1) {
			return Math.min(1, Math.max(0, point));
		}
		return Math.min(1, Math.max(0, point / size));
	}

	const trimmed = point.trim();
	if (trimmed.endsWith('%')) {
		const value = Number.parseFloat(trimmed.slice(0, -1));
		if (Number.isFinite(value)) {
			return Math.min(1, Math.max(0, value / 100));
		}
		return 1;
	}

	if (trimmed.endsWith('px')) {
		const value = Number.parseFloat(trimmed.slice(0, -2));
		if (Number.isFinite(value)) {
			return Math.min(1, Math.max(0, value / size));
		}
		return 1;
	}

	if (trimmed.endsWith('rem')) {
		const value = Number.parseFloat(trimmed.slice(0, -3));
		const rem =
			typeof document !== 'undefined'
				? Number.parseFloat(getComputedStyle(document.documentElement).fontSize) || 16
				: 16;
		if (Number.isFinite(value)) {
			return Math.min(1, Math.max(0, (value * rem) / size));
		}
		return 1;
	}

	const numeric = Number.parseFloat(trimmed);
	if (Number.isFinite(numeric)) {
		return Math.min(1, Math.max(0, numeric <= 1 ? numeric : numeric / size));
	}

	return 1;
}

export function resolveSnapFractions(
	snapPoints: ReadonlyArray<DrawerSnapPoint> | undefined,
	size: number,
): number[] {
	if (!snapPoints || snapPoints.length === 0) {
		return [];
	}
	return snapPoints.map((point) => resolveSnapFraction(point, size)).sort((a, b) => a - b);
}

export function nearestSnapIndex(fractions: number[], value: number): number {
	if (fractions.length === 0) return 0;
	let bestIndex = 0;
	let bestDistance = Math.abs(fractions[0]! - value);
	for (let i = 1; i < fractions.length; i += 1) {
		const distance = Math.abs(fractions[i]! - value);
		if (distance < bestDistance) {
			bestDistance = distance;
			bestIndex = i;
		}
	}
	return bestIndex;
}

export function isFocusableField(target: EventTarget | null): target is HTMLElement {
	if (!(target instanceof HTMLElement)) return false;
	const tag = target.tagName;
	if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
	return target.isContentEditable;
}

/**
 * True once movement along the swipe axis dominates the cross-axis and
 * exceeds {@link DIRECTION_ATTRIBUTION_PX}.
 */
export function isSwipeDirectionAttributed(
	direction: DrawerSwipeDirection,
	dx: number,
	dy: number,
): boolean {
	const along = Math.abs(axisDelta(direction, dx, dy));
	const cross = direction === 'up' || direction === 'down' ? Math.abs(dx) : Math.abs(dy);
	return along >= DIRECTION_ATTRIBUTION_PX && along >= cross;
}

/**
 * Returns true when a dismiss swipe should not start because the gesture
 * began on a nested/page scroller that still has room to scroll in the
 * swipe direction (or is the document scroller).
 */
export function shouldIgnoreSwipeFromScroller(
	target: Element,
	direction: DrawerSwipeDirection,
	popup: HTMLElement | null,
): boolean {
	let node: Element | null = target;
	while (node && node !== popup) {
		if (node instanceof HTMLElement) {
			const style = getComputedStyle(node);
			const overflowY = style.overflowY;
			const overflowX = style.overflowX;
			const canScrollY =
				(overflowY === 'auto' || overflowY === 'scroll' || overflowY === 'overlay') &&
				node.scrollHeight > node.clientHeight + 1;
			const canScrollX =
				(overflowX === 'auto' || overflowX === 'scroll' || overflowX === 'overlay') &&
				node.scrollWidth > node.clientWidth + 1;

			// Scroll positions can be fractional (zoom, high-DPI), so edges allow 1px.
			if (direction === 'down' || direction === 'up') {
				if (canScrollY) {
					const maxTop = node.scrollHeight - node.clientHeight;
					const atTop = node.scrollTop < 1;
					const atBottom = node.scrollTop > maxTop - 1;
					if (direction === 'down' && !atTop) return true;
					if (direction === 'up' && !atBottom) return true;
				}
			} else if (canScrollX) {
				const maxLeft = node.scrollWidth - node.clientWidth;
				// RTL scrollers report `scrollLeft` from 0 (right edge) down to `-maxLeft`.
				const fromLeft = style.direction === 'rtl' ? maxLeft + node.scrollLeft : node.scrollLeft;
				const atLeft = fromLeft < 1;
				const atRight = fromLeft > maxLeft - 1;
				if (direction === 'right' && !atLeft) return true;
				if (direction === 'left' && !atRight) return true;
			}
		}
		node = node.parentElement;
	}

	// Ignore swipes that begin on the page/document scroller itself.
	const scrollingElement = document.scrollingElement;
	if (
		scrollingElement instanceof HTMLElement &&
		(target === scrollingElement || target === document.documentElement || target === document.body)
	) {
		return true;
	}

	return false;
}
