import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { mdsvex } from 'mdsvex';
import rehypeSlug from 'rehype-slug';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { mdsvexHighlighter } from './src/lib/highlight.ts';
import { rehypeBaseUiLinks } from './src/lib/rehype-base-ui-links.js';

const root = dirname(fileURLToPath(import.meta.url));

/** Canonical origin used while prerendering (sitemap, OG URLs, llms.txt). */
const prerenderOrigin = process.env.PUBLIC_SITE_ORIGIN ?? 'http://sveltekit-prerender';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	extensions: ['.svelte', '.md'],
	preprocess: [
		mdsvex({
			extensions: ['.md'],
			layout: {
				_: join(root, 'src/lib/MdPage.svelte')
			},
			highlight: {
				highlighter: mdsvexHighlighter
			},
			rehypePlugins: [rehypeSlug, rehypeBaseUiLinks]
		}),
		vitePreprocess()
	],
	kit: {
		adapter: adapter({
			pages: 'build',
			assets: 'build',
			// SPA shell for unknown URLs: nginx serves it with status 404 (`error_page`),
			// and the client router renders `+error.svelte` with `page.status === 404`.
			fallback: '404.html',
			precompress: false,
			strict: true
		}),
		// Absolute asset URLs so 404.html renders correctly when nginx serves it
		// for an arbitrary missing path (relative `../_app/` would resolve wrongly).
		paths: { relative: false },
		prerender: {
			origin: prerenderOrigin,
			entries: ['*', '/robots.txt', '/sitemap.xml', '/llms.txt', '/llms-full.txt'],
			// Demo components use placeholder hash links (e.g. href="#docs").
			handleMissingId: 'warn'
		}
	},
	// Do not force runes globally — mdsvex layouts still emit $$props.
	// .svelte files that use $props() compile in runes mode automatically.
	vitePlugin: {
		inspector: true,
		dynamicCompileOptions({ filename }) {
			if (filename.endsWith('.md')) {
				return { runes: false };
			}
		}
	}
};

export default config;
