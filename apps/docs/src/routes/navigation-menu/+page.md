---
title: Navigation Menu
description: 'A collection of links for site navigation.'
seoDescription: 'Headless Svelte 5 navigation menu for site headers: links and flyout content panels with keyboard navigation and an animatable viewport. Accessible, unstyled.'
---

<script>
	import ApiReference from '$lib/api/ApiReference.svelte';
	import ComponentPreview from '$lib/ComponentPreview.svelte';
	import Demo from './demo.svelte';
	import demoSource from './demo.svelte?raw';
</script>

<ComponentPreview code={demoSource}>

{#snippet preview()}
<Demo />
{/snippet}

</ComponentPreview>

## API Reference

<ApiReference slug="navigation-menu" />
