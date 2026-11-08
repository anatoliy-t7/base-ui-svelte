---
title: Preview Card
description: 'A popup that appears when a link or element is hovered or focused.'
seoDescription: 'Headless Svelte 5 preview card: a popup that previews linked content on hover or focus, with open and close delays and Floating UI positioning. Accessible.'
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

<ApiReference slug="preview-card" />
