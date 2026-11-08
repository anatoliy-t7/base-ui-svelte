---
title: Tooltip
description: 'A popup that displays information related to an element when hovered or focused.'
seoDescription: 'Accessible Svelte 5 tooltip that shows a short label on hover or focus, with shared delay groups, Floating UI positioning, and portal rendering. Unstyled.'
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

<ApiReference slug="tooltip" />
