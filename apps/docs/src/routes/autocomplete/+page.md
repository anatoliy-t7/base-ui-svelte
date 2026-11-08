---
title: Autocomplete
description: 'An input that suggests values as the user types.'
seoDescription: 'Headless Svelte 5 autocomplete input that suggests values as users type, with combobox ARIA, keyboard navigation, filtering, and data-* styling hooks.'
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

## `readOnly`

`readOnly` locks the value and typing, not browsing. The popup can still open; selection stays blocked.

## API Reference

<ApiReference slug="autocomplete" />
