---
title: Form
description: 'A form root that coordinates field validation and submit handling.'
seoDescription: 'Svelte 5 Form component that coordinates field validation, server errors, and submit handling across Field parts. Headless, accessible, and unstyled.'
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

<ApiReference slug="form" />
