---
title: Fieldset
description: 'A group of related form fields with a legend.'
seoDescription: 'Headless Svelte 5 fieldset that groups related form fields under an accessible legend, with shared disabled state. Unstyled; pairs with Field and Form.'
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

<ApiReference slug="fieldset" />
