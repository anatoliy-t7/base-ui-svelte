/**
 * Add target="_blank" to anchors pointing at https://base-ui.com, and add a trailing
 * slash to internal page links (`/handbook/differences` → `/handbook/differences/`)
 * so crawlers hit the canonical URL directly instead of a redirect.
 * @returns {(tree: { type?: string; tagName?: string; properties?: Record<string, unknown>; children?: unknown[] }) => void}
 */
export function rehypeBaseUiLinks() {
	return (tree) => {
		walk(tree);
	};
}

/**
 * @param {unknown} node
 */
function walk(node) {
	if (!node || typeof node !== 'object') return;

	const el =
		/** @type {{ type?: string; tagName?: string; properties?: Record<string, unknown>; children?: unknown[] }} */ (
			node
		);

	if (el.type === 'element' && el.tagName === 'a') {
		const href = el.properties?.href;
		const internal = withTrailingSlash(href);
		if (internal !== undefined) {
			el.properties = el.properties ?? {};
			el.properties.href = internal;
		}
		if (isBaseUiHref(href)) {
			el.properties = el.properties ?? {};
			el.properties.target = '_blank';
			el.properties.rel = 'noopener noreferrer';
		}
	}

	if (Array.isArray(el.children)) {
		for (const child of el.children) walk(child);
	}
}

/**
 * @param {unknown} href
 */
function isBaseUiHref(href) {
	if (typeof href !== 'string') return false;
	return href === 'https://base-ui.com' || href.startsWith('https://base-ui.com/');
}

/** Static files and generated text routes; anything else is a page (even `/releases/v0.3.1`). */
const FILE_EXTENSION =
	/\.(md|txt|xml|json|png|jpe?g|gif|webp|avif|svg|ico|pdf|css|js|mjs|zip|tgz|woff2?)$/i;

/**
 * Root-relative page path without a file extension → same path with a trailing slash.
 * @param {unknown} href
 * @returns {string | undefined}
 */
function withTrailingSlash(href) {
	if (typeof href !== 'string' || !href.startsWith('/') || href.startsWith('//')) return undefined;
	const hashIndex = href.search(/[?#]/);
	const path = hashIndex === -1 ? href : href.slice(0, hashIndex);
	const rest = hashIndex === -1 ? '' : href.slice(hashIndex);
	if (path === '/' || path.endsWith('/')) return undefined;
	if (FILE_EXTENSION.test(path)) return undefined;
	return `${path}/${rest}`;
}
