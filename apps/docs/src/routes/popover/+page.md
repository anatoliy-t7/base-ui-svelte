---
title: Popover
description: 'Displays rich content in a portal, triggered by a button.'
seoDescription: 'Accessible Svelte 5 popover that shows rich content in a portal, anchored to a trigger with Floating UI positioning, focus management, and dismissal. Unstyled.'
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

<ApiReference slug="popover" />
