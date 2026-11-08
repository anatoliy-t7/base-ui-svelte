<script lang="ts">
	import type { Snippet } from 'svelte';
	import DocHeader from './DocHeader.svelte';
	import Seo from './Seo.svelte';

	let {
		title,
		description,
		lead,
		seoTitle,
		seoDescription,
		children
	}: {
		title?: string;
		/** Preferred (bits-ui / shadcn-svelte style). Shown as the visible lead. */
		description?: string;
		/** @deprecated Prefer `description`. */
		lead?: string;
		/** Optional `<title>` override (brand suffix is appended). */
		seoTitle?: string;
		/** Optional meta description (~150 chars); falls back to `description`. */
		seoDescription?: string;
		children?: Snippet;
	} = $props();

	const summary = $derived(description ?? lead);
</script>

<Seo {title} {seoTitle} description={seoDescription ?? summary} type="article" />

{#if title}
	<DocHeader {title} lead={summary} />
{/if}

<article class="prose">
	{#if children}
		{@render children()}
	{/if}
</article>
