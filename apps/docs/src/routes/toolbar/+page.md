---
title: Toolbar
description: 'A container for grouping a set of controls.'
seoDescription: 'Headless Svelte 5 toolbar that groups buttons, toggles, and inputs with roving focus and arrow-key navigation, following the WAI-ARIA toolbar pattern.'
---

<script>
	import ApiReference from '$lib/api/ApiReference.svelte';
	import ComponentPreview from '$lib/ComponentPreview.svelte';
	import Demo from './demo.svelte';
	import demoSource from './demo.svelte?raw';
</script>

<ComponentPreview code={demoSource} align="center">

{#snippet preview()}
<Demo />
{/snippet}

</ComponentPreview>

## API Reference

<ApiReference slug="toolbar" />
