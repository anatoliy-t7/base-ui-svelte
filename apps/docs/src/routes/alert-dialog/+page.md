---
title: Alert Dialog
description: 'A modal dialog that interrupts the user with important content and expects a response.'
seoDescription: 'Accessible Svelte 5 alert dialog for confirmations and destructive actions. Unstyled, with focus trap, role=alertdialog, and controlled or default open state.'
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

<ApiReference slug="alert-dialog" />
