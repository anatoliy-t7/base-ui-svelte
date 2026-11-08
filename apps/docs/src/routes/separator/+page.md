---
title: Separator
description: 'Visually or semantically separates content.'
seoDescription: 'Svelte 5 separator that divides content visually or semantically, with horizontal and vertical orientation and role=separator. Headless and unstyled.'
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

## Usage

Import `Separator` from `base-ui-svelte/separator` and place it between groups of content. It renders a `div` with `role="separator"`, so assistive technology announces the boundary. A plain `<hr>` only works for horizontal, block-level breaks.

```svelte
<script lang="ts">
	import { Separator } from 'base-ui-svelte/separator';
</script>

<nav>
	<a href="/docs">Docs</a>
	<a href="/blog">Blog</a>
	<Separator orientation="vertical" class="h-4 w-px bg-gray-300" />
	<a href="/login">Log in</a>
</nav>
```

## Orientation

`orientation` defaults to `horizontal`. Set it to `vertical` to separate items laid out in a row, such as toolbar groups or inline navigation links. The vertical variant also sets `aria-orientation="vertical"`.

## Styling

The separator has no default styles; give it a size and color yourself. Use the `data-orientation` attribute to style both directions from one rule:

```css
.separator[data-orientation='horizontal'] {
	height: 1px;
	width: 100%;
}
.separator[data-orientation='vertical'] {
	width: 1px;
	align-self: stretch;
}
```

## Accessibility

- Uses `role="separator"` with the correct `aria-orientation`, matching the [WAI-ARIA separator role](https://www.w3.org/TR/wai-aria-1.2/#separator).
- Separators are not focusable. If a divider is purely decorative, a styled border on a neighboring element is enough and you can skip this component.

## API Reference

<ApiReference slug="separator" />
