---
title: Slider
description: 'An input where the user selects a value from a range.'
seoDescription: 'Headless Svelte 5 slider for picking a value or range by dragging thumbs, with keyboard steps, min and max, orientation, and accessible ARIA. Unstyled.'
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

<ApiReference slug="slider" />
