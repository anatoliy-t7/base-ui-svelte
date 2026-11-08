---
title: Checkbox
description: 'A control that allows the user to toggle between checked and not checked.'
seoDescription: 'Unstyled, accessible Svelte 5 checkbox with indeterminate state, bind:checked, native form integration, and data-checked hooks for custom styling.'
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

<ApiReference slug="checkbox" />
