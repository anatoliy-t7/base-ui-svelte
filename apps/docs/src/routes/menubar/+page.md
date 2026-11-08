---
title: Menubar
description: 'A horizontal menu bar of menus.'
seoDescription: 'Headless Svelte 5 menubar: a horizontal bar of dropdown menus like a desktop app, with roving focus, arrow-key navigation, and accessible menu roles.'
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

<ApiReference slug="menubar" />
