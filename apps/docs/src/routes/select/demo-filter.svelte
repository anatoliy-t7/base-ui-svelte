<script lang="ts">
	import { Select } from 'base-ui-svelte/select';

	const countries = [
		'Argentina',
		'Australia',
		'Brazil',
		'Canada',
		'France',
		'Germany',
		'Japan',
		'Mexico',
		'Spain',
		'United Kingdom'
	];
</script>

<Select.FilterProvider autoHighlight>
	<Select.Root>
		<Select.Trigger class="select-trigger" aria-label="Country">
			<Select.Value class="select-value" placeholder="Choose country" />
			<Select.Icon class="select-icon" />
		</Select.Trigger>
		<Select.Portal>
			<Select.Positioner sideOffset={4}>
				<Select.Popup class="select-popup">
					<div class="select-input-group">
						<Select.Input
							class="select-input"
							placeholder="Search…"
							aria-label="Search countries"
						/>
						<Select.Clear class="select-clear" />
					</div>
					<Select.Empty class="select-empty">No countries found.</Select.Empty>
					<Select.List>
						{#each countries as country (country)}
							<Select.Item class="select-item" value={country}>
								<Select.ItemText>{country}</Select.ItemText>
								<Select.ItemIndicator class="select-item-indicator" />
							</Select.Item>
						{/each}
					</Select.List>
				</Select.Popup>
			</Select.Positioner>
		</Select.Portal>
	</Select.Root>
</Select.FilterProvider>
