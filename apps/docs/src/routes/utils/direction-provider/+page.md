---
title: Direction Provider
description: Set text direction (LTR / RTL) for descendants.
seoDescription: 'Direction Provider for base-ui-svelte: set LTR or RTL text direction so menus, sliders, and keyboard navigation behave correctly in Svelte 5 apps.'
---

Import from `base-ui-svelte/direction-provider` to provide reading direction through Svelte context (same role as Base UI’s Direction Provider).

```svelte
<script lang="ts">
	import { DirectionProvider } from 'base-ui-svelte/direction-provider';
</script>

<DirectionProvider direction="rtl">
	<!-- app -->
</DirectionProvider>
```

Upstream: [Base UI Direction Provider](https://base-ui.com/react/utils/direction-provider).
