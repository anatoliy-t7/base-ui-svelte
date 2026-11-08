---
title: Meter
description: 'A graphical display of a numeric value within a range.'
seoDescription: 'Accessible Svelte 5 meter that shows a numeric value within a known range, such as storage or battery level. Unstyled parts with role=meter and ARIA values.'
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

<ApiReference slug="meter" />
