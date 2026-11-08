---
title: Toggle
description: 'A two-state button that can be either on or off.'
seoDescription: 'Unstyled Svelte 5 toggle button with an on and off pressed state, aria-pressed, bindable state, and a data-pressed styling hook. Pairs with Toolbar.'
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

<ApiReference slug="toggle" />
