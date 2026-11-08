---
title: Checkbox Group
description: 'A set of checkboxes for selecting multiple options.'
seoDescription: 'Headless Svelte 5 checkbox group for selecting multiple options, with a parent select-all checkbox, shared bind:value, and accessible labelling via Field.'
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

<ApiReference slug="checkbox-group" />
