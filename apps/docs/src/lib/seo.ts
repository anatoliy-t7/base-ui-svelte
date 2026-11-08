/** Site-wide SEO defaults for the docs app. */

import { HOME_DESCRIPTION } from './home-seo.js';
import { navSections, type NavSectionKind } from './nav.js';

export const SITE_NAME = 'base-ui-svelte';

export const SITE_TAGLINE = 'Unofficial Base UI port for Svelte 5';

/** Browser tab / OG title for `/` (brand + positioning). */
export const HOME_DOCUMENT_TITLE = `${SITE_NAME} · ${SITE_TAGLINE}`;

export const DEFAULT_DESCRIPTION =
	'Unofficial Svelte 5 port of Base UI — unstyled, accessible compound components. Not affiliated with MUI or the Base UI team.';

/** Prefer the homepage-tuned blurb when no page description is set. */
export { HOME_DESCRIPTION };

export const GITHUB_URL = 'https://github.com/anatoliy-t7/base-ui-svelte';

export const NPM_URL = 'https://www.npmjs.com/package/base-ui-svelte';

/** Absolute path under `static/` used for Open Graph / Twitter cards. PNG for broad scraper support. */
export const OG_IMAGE_PATH = '/og.png';

export const OG_IMAGE_WIDTH = 1200;

export const OG_IMAGE_HEIGHT = 630;

export const OG_IMAGE_TYPE = 'image/png';

function pathsOfKind(kind: NavSectionKind): ReadonlySet<string> {
	return new Set(
		navSections
			.filter((section) => section.kind === kind)
			.flatMap((section) => section.items.map((item) => pageUrlPath(item.href)))
	);
}

const componentPaths = pathsOfKind('components');
const utilPaths = pathsOfKind('utils');

/**
 * Document `<title>`. Component and util pages get a keyword-led pattern
 * (`Svelte Popover – Headless, Accessible · base-ui-svelte`); other pages can set
 * `seoTitle` in front matter, otherwise fall back to `{title} · base-ui-svelte`.
 */
export function formatPageTitle(
	pageTitle: string | undefined,
	pathname = '',
	seoTitle?: string
): string {
	const override = seoTitle?.trim();
	if (override) return `${override} · ${SITE_NAME}`;
	const trimmed = pageTitle?.trim();
	if (!trimmed || trimmed === SITE_NAME) return SITE_NAME;
	const path = pathname ? pageUrlPath(pathname) : '';
	if (componentPaths.has(path)) return `Svelte ${trimmed} – Headless, Accessible · ${SITE_NAME}`;
	if (utilPaths.has(path)) return `${trimmed} – Svelte 5 Utility · ${SITE_NAME}`;
	return `${trimmed} · ${SITE_NAME}`;
}

export function resolveDescription(
	description: string | undefined,
	lead: string | undefined
): string {
	const value = (description ?? lead)?.trim();
	return value && value.length > 0 ? value : DEFAULT_DESCRIPTION;
}

export function absoluteUrl(origin: string, path: string): string {
	const base = origin.replace(/\/$/, '');
	if (path === '/' || path === '') return `${base}/`;
	const normalized = path.startsWith('/') ? path : `/${path}`;
	return `${base}${normalized}`;
}

/** HTML doc paths always use a trailing slash (see `trailingSlash: 'always'`). */
export function pageUrlPath(path: string): string {
	if (path === '/' || path === '') return '/';
	const normalized = path.startsWith('/') ? path : `/${path}`;
	return normalized.endsWith('/') ? normalized : `${normalized}/`;
}

/** Escape `<` so JSON-LD cannot break out of a `<script>` tag. */
export function stringifyJsonLd(value: unknown): string {
	return JSON.stringify(value).replaceAll('<', '\\u003c');
}
