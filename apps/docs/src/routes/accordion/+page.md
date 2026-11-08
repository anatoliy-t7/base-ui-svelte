---
title: Accordion
description: 'A vertically stacked set of interactive headings that each reveal a section of content.'
seoDescription: 'Headless Svelte 5 accordion: stacked headings that expand and collapse content panels, with full keyboard support, ARIA wiring, and controlled bind:value.'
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

<ApiReference slug="accordion" />
