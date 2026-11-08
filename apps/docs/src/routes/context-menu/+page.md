---
title: Context Menu
description: 'Displays a menu located at the pointer, triggered by a right-click or long-press.'
seoDescription: 'Headless Svelte 5 context menu opened by right-click or long-press at the pointer, with accessible menu roles, submenus, keyboard navigation, and data-* hooks.'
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

<ApiReference slug="context-menu" />
