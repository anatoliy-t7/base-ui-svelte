<script lang="ts">
	import { setContext } from 'svelte';
	import { useId } from '../internal/controllable.svelte.js';
	import { SELECT_FILTER_CONTEXT } from '../internal/context-keys.js';
	import { useFilter } from '../internal/filter.js';
	import type {
		SelectFilterChangeEventDetails,
		SelectFilterContext,
		SelectFilterProviderProps,
	} from './types.js';

	let {
		filter,
		autoHighlight = false,
		locale,
		value = $bindable(undefined),
		defaultValue = '',
		onValueChange,
		children,
	}: SelectFilterProviderProps = $props();

	let uncontrolled = $state<string | undefined>(undefined);

	const isControlled = $derived(value !== undefined);
	const query = $derived(isControlled ? (value ?? '') : (uncontrolled ?? defaultValue));
	const collatorFilter = $derived(useFilter({ locale }));

	function setQuery(next: string, details: SelectFilterChangeEventDetails): void {
		if (next === query) return;
		if (isControlled) {
			value = next;
		} else {
			uncontrolled = next;
		}
		onValueChange?.(next, details);
	}

	function matches(label: string): boolean {
		if (filter === null) return true;
		const trimmed = query.trim();
		if (!trimmed) return true;
		if (typeof filter === 'function') return filter(label, trimmed);
		return collatorFilter.contains(label, trimmed);
	}

	const inputId = useId('select-input');

	let input = $state<HTMLInputElement | null>(null);

	setContext(SELECT_FILTER_CONTEXT, {
		get query() {
			return query;
		},
		setQuery,
		matches,
		get autoHighlight() {
			return autoHighlight;
		},
		get external() {
			return filter === null;
		},
		inputId,
		get input() {
			return input;
		},
		set input(next) {
			input = next;
		},
	} satisfies SelectFilterContext);
</script>

{#if children}
	{@render children()}
{/if}
