---
title: Input
description: 'A text input control.'
seoDescription: 'Unstyled Svelte 5 text input that integrates with Field for labels, descriptions, and validation state, and exposes data-* attributes for styling. Accessible.'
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

`Input` renders a native `<input>` and accepts every standard input attribute (`type`, `name`, `placeholder`, `autocomplete`, …). Use `bind:value` for controlled state, or `defaultValue` with `onValueChange` when you only need to react to changes.

```svelte
<script lang="ts">
	import { Input } from 'base-ui-svelte/input';

	let email = $state('');
</script>

<Input type="email" bind:value={email} placeholder="you@example.com" aria-label="Email" />
```

## With Field

Put `Input` inside [Field](/field) to get an accessible label, description, and validation message without wiring IDs by hand. The input picks up `aria-describedby` and `aria-invalid` from the field automatically.

```svelte
<script lang="ts">
	import { Field } from 'base-ui-svelte/field';
	import { Input } from 'base-ui-svelte/input';
</script>

<Field.Root>
	<Field.Label>Email</Field.Label>
	<Input type="email" required />
	<Field.Description>We will not share your email.</Field.Description>
	<Field.Error />
</Field.Root>
```

## Styling

`Input` is unstyled. Inside a Field it exposes state as data attributes you can target in CSS or Tailwind (`data-[invalid]:border-red-500`):

| Attribute       | Present when                        |
| --------------- | ----------------------------------- |
| `data-disabled` | the input is disabled               |
| `data-focused`  | the input has focus                 |
| `data-filled`   | the input has a value               |
| `data-dirty`    | the value changed from its default  |
| `data-touched`  | the input has been focused and left |
| `data-valid`    | validation passed                   |
| `data-invalid`  | validation failed                   |

For multi-field forms, see the [Forms handbook](/handbook/forms).

## API Reference

<ApiReference slug="input" />
