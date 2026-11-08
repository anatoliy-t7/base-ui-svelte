---
title: About
description: Unofficial Svelte 5 port of Base UI.
seoDescription: 'About base-ui-svelte: an unofficial, MIT-licensed Svelte 5 port of the Base UI headless component library. What it is, its goals, and how it tracks upstream.'
seoTitle: 'About: Svelte 5 Port of Base UI'
---

**base-ui-svelte** reimplements Base UI–inspired APIs and accessibility behavior for Svelte 5. It is **not affiliated** with MUI or the Base UI team.

For product philosophy and broader context, see upstream [Base UI About](https://base-ui.com/react/overview/about) and this site’s [Community](/overview/community) page.

Svelte-specific install and divergence notes live in [Quick start](/) and [Differences](/handbook/differences).

## What it is

base-ui-svelte is a headless component library for Svelte 5. Each component, such as [Dialog](/dialog), [Select](/select), or [Tabs](/tabs), handles behavior, keyboard interaction, focus management, and ARIA. Styling is entirely up to you. Components ship without CSS and expose `data-*` attributes (`data-open`, `data-disabled`, `data-checked`, …) so you can style them with plain CSS, Tailwind, or any other approach.

## Goals

- **Match Base UI.** Part names, props, and data attributes follow Base UI React, so its documentation and patterns carry over. Where Svelte needs something different, such as snippets instead of React children, `class` instead of `className`, or `bind:` for controlled state, the change is documented in [Differences](/handbook/differences).
- **Accessible by default.** Components follow WAI-ARIA authoring practices and are tested with axe. See [Accessibility](/overview/accessibility).
- **Svelte 5 native.** Built with runes (`$state`, `$derived`, `$bindable`) and snippets, with no stores or legacy syntax.
- **Optional styles.** If you want a starting point, `@base-ui-svelte/styles` provides Tailwind CSS v4 recipes. The core package stays headless. See [Styling](/handbook/styling).

## License and status

base-ui-svelte is free and open source under the MIT license. It is maintained independently on [GitHub](https://github.com/anatoliy-t7/base-ui-svelte), and versions are tracked on the [Releases](/overview/releases) page, separately from Base UI React.
