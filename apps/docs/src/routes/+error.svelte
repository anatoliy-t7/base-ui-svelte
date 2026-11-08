<script lang="ts">
	import { page } from '$app/state';
	import Seo from '$lib/Seo.svelte';

	const notFound = $derived(page.status === 404);
	const heading = $derived(notFound ? 'Page not found' : 'Something went wrong');
</script>

<!-- Unknown URLs: nginx serves the adapter fallback (404.html) and the router lands here. -->
<Seo title={heading} noindex />

<header class="doc-header">
	<h1>{heading}</h1>
	<p class="doc-lead">
		{#if notFound}
			The page you are looking for does not exist or has moved.
		{:else}
			{page.error?.message ?? 'An unexpected error occurred.'}
		{/if}
	</p>
</header>

<article class="prose">
	<p>Try one of these instead:</p>
	<ul>
		<li><a href="/">Quick start</a> — install and assemble your first component</li>
		<li>
			<a href="/handbook/styling/">Styling</a> — data attributes, classes, and optional styles
		</li>
		<li>
			<a href="/popover/">Popover</a>, <a href="/dialog/">Dialog</a>, <a href="/select/">Select</a>,
			and the rest of the components in the sidebar
		</li>
	</ul>
</article>
