---
title: Customization
description: Customize behavior and appearance without forking the library.
seoDescription: 'Customize base-ui-svelte behavior and appearance without forking: controlled state, event handlers, data attributes, and wrapper components in Svelte 5.'
seoTitle: 'Customizing Headless Svelte Components'
---

## Appearance

- Pass `class` / style on each part
- Use `data-*` hooks or [`@base-ui-svelte/styles`](/handbook/styling)

## Behavior

- Controlled state via `bind:` and `on*Change`
- Compose with snippets and `render` tag strings ([Composition](/handbook/composition))
- Merge DOM props with [`mergeProps`](/utils/merge-props)

Upstream: [Base UI Customization](https://base-ui.com/react/handbook/customization).
