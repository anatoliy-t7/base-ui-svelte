---
title: Scroll Area
description: 'Augments native scroll functionality for custom styling.'
seoDescription: 'Headless Svelte 5 scroll area that keeps native scrolling while letting you style custom scrollbars and thumbs. Accessible, unstyled, and lightweight.'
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

<ApiReference slug="scroll-area" />
