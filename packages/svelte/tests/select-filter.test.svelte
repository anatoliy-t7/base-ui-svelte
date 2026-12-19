<script lang="ts">
	import { Select } from '../src/select/index.js';
	import type { SelectFilterChangeEventDetails } from '../src/select/index.js';

	let {
		multiple = false,
		autoHighlight = false,
		query = undefined as string | undefined,
		filter = undefined as ((text: string, query: string) => boolean) | null | undefined,
		onQueryChange,
		onSubmit,
	}: {
		multiple?: boolean;
		autoHighlight?: boolean | 'always';
		query?: string | undefined;
		filter?: ((text: string, query: string) => boolean) | null | undefined;
		onQueryChange?: (value: string, details: SelectFilterChangeEventDetails) => void;
		onSubmit?: (event: SubmitEvent) => void;
	} = $props();

	const fruits = [
		{ value: 'apple', label: 'Apple' },
		{ value: 'banana', label: 'Banana' },
		{ value: 'cherry', label: 'Cherry' },
	];
</script>

<form
	data-testid="form"
	onsubmit={(event) => {
		event.preventDefault();
		onSubmit?.(event);
	}}
>
	<Select.FilterProvider {autoHighlight} {filter} value={query} onValueChange={onQueryChange}>
		<Select.Root {multiple} name="fruit">
			<Select.Label data-testid="label">Fruit</Select.Label>
			<Select.Trigger data-testid="trigger">
				<Select.Value data-testid="value" placeholder="Pick a fruit" />
			</Select.Trigger>
			<Select.Portal>
				<Select.Positioner>
					<Select.Popup data-testid="popup">
						<Select.Input data-testid="input" aria-label="Search fruits" />
						<Select.Clear data-testid="clear" />
						<Select.Empty data-testid="empty">No fruits found</Select.Empty>
						<Select.List data-testid="list">
							{#each fruits as fruit (fruit.value)}
								<Select.Item data-testid="item-{fruit.value}" value={fruit.value}>
									<Select.ItemText>{fruit.label}</Select.ItemText>
								</Select.Item>
							{/each}
						</Select.List>
					</Select.Popup>
				</Select.Positioner>
			</Select.Portal>
		</Select.Root>
	</Select.FilterProvider>
</form>
