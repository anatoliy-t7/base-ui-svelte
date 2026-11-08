---
title: Dialog
description: 'A window overlaid on the primary content for focused tasks.'
seoDescription: 'Accessible Svelte 5 modal dialog with focus trap, scroll lock, Escape and outside-click dismissal, portal rendering, and bind:open. Unstyled and composable.'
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

<ApiReference slug="dialog" />
