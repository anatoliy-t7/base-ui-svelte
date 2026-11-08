---
title: Progress
description: 'Displays an indicator showing the completion progress of a task.'
seoDescription: 'Unstyled Svelte 5 progress bar that shows task completion, with an indeterminate state, role=progressbar, and ARIA values. Style the track and indicator freely.'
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

<ApiReference slug="progress" />
