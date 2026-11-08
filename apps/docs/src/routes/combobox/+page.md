---
title: Combobox
description: 'An input combined with a listbox of selectable options.'
seoDescription: 'Accessible Svelte 5 combobox: a text input combined with a filterable listbox. Single or multiple selection, keyboard navigation, unstyled composable parts.'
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

## `createItems`

Use `Combobox.createItems()` when selection should store a primitive ID while the list still renders from richer source objects:

```ts
const items = Combobox.createItems(users, {
	getValue: (user) => user.id,
	getLabel: (user) => user.name
});

// <Combobox.Root {items}>…
```

Pass the collection to `items`. Labels resolve via `getLabel` for values present in the collection; use `itemToStringLabel` as a fallback for values outside the current data set.

## `readOnly` and preserving filter text

`readOnly` locks the value, not the interaction — the popup still opens for browsing.

To keep the filter after a multi-select item press:

```ts
onInputChange={(_value, eventDetails) => {
	if (eventDetails.isItemPress) {
		eventDetails.cancel();
	}
}}
```

## API Reference

<ApiReference slug="combobox" />
