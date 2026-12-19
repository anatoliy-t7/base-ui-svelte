/** Number of fractional decimal digits in `value`'s shortest representation. */
function countDecimals(value: number): number {
	if (!Number.isFinite(value) || Number.isInteger(value)) return 0;
	const [coefficient = '', exponent = '0'] = String(value).toLowerCase().split('e');
	const fraction = coefficient.split('.')[1]?.length ?? 0;
	return Math.max(0, fraction - Number(exponent));
}

/** Shared power-of-ten scale for the operands, or `null` when scaling isn't exact. */
function getScale(...values: number[]): number | null {
	const decimals = Math.max(...values.map(countDecimals));
	if (decimals > 15) return null;
	const scale = 10 ** decimals;
	for (const value of values) {
		if (!Number.isSafeInteger(Math.round(value * scale))) return null;
	}
	return scale;
}

/**
 * Adds two numbers using scaled integers when the operands fit, so decimal
 * steps land exactly (`16384 + 0.01` → `16384.01`, `0.1 + 0.2` → `0.3`).
 */
export function addDecimal(a: number, b: number): number {
	const scale = getScale(a, b);
	if (scale === null) return a + b;
	return (Math.round(a * scale) + Math.round(b * scale)) / scale;
}

/** Snaps `value` to the nearest `min + k * step`, exactly when the operands fit. */
export function snapToStep(value: number, min: number, step: number): number {
	const scale = getScale(value, min, step);
	if (scale === null) {
		return Number((Math.round((value - min) / step) * step + min).toFixed(10));
	}
	const scaledMin = Math.round(min * scale);
	const scaledStep = Math.round(step * scale);
	const steps = Math.round((Math.round(value * scale) - scaledMin) / scaledStep);
	return (steps * scaledStep + scaledMin) / scale;
}
