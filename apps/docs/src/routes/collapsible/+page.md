---
title: Collapsible
description: 'An interactive component which expands/collapses a panel.'
seoDescription: 'Headless Svelte 5 collapsible that shows and hides a panel, with an aria-expanded trigger, animatable open and close via data attributes, and bind:open.'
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

<ApiReference slug="collapsible" />
