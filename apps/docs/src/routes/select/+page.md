---
title: Select
description: 'Displays a list of options for the user to pick from.'
seoDescription: 'Accessible Svelte 5 select: a custom dropdown listbox for picking options, with keyboard navigation, typeahead, groups, and form integration. Unstyled.'
---

<script>
	import ApiReference from '$lib/api/ApiReference.svelte';
	import ComponentPreview from '$lib/ComponentPreview.svelte';
	import Demo from './demo.svelte';
	import demoSource from './demo.svelte?raw';
	import DemoFilter from './demo-filter.svelte';
	import demoFilterSource from './demo-filter.svelte?raw';
</script>

<ComponentPreview code={demoSource}>

{#snippet preview()}
<Demo />
{/snippet}

</ComponentPreview>

## `readOnly`

`readOnly` locks the value, not the interaction. The popup still opens for browsing; item presses, Enter-to-select, and closed-trigger typeahead commits stay blocked.

## Filtering (preview)

Wrap `Select.Root` in `Select.FilterProvider` and add `Select.Input` to the popup to make the list searchable. Items that don't match the query are hidden but stay selected. `Select.Clear` clears the query, not the value, and `Select.Empty` shows a message when nothing matches.

- The trigger keeps its `combobox` role and opens a `dialog` holding a `searchbox` and the `listbox`.
- `autoHighlight` highlights the first match while typing (`'always'` also when the query is empty).
- Single selects close on selection. Multiple selects stay open, clear the query, and keep the toggled item highlighted.
- Enter in the input does nothing while no item is highlighted, so it never submits a surrounding form.
- The query resets once the popup finishes closing. Control it with `value` / `onValueChange` on the provider.
- Pass `filter={null}` to filter items yourself, or a `(text, query) => boolean` function to customize matching.

<ComponentPreview code={demoFilterSource}>

{#snippet preview()}
<DemoFilter />
{/snippet}

</ComponentPreview>

## API Reference

<ApiReference slug="select" />
