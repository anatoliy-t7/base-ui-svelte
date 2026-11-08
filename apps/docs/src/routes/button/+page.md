---
title: Button
description: 'A clickable button that supports native and polymorphic rendering.'
seoDescription: 'Accessible Svelte 5 button primitive with native and polymorphic rendering, focusable disabled state, and data-* hooks. Unstyled, ready for your design system.'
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

<ApiReference slug="button" />
