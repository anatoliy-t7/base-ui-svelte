<script lang="ts">
	import {
		Accordion,
		Checkbox,
		CheckboxGroup,
		Collapsible,
		Combobox,
		ContextMenu,
		Drawer,
		Meter,
		Tooltip,
	} from '../src/index.js';
	import { NumberField } from '../src/number-field/index.js';
	import { OTPField } from '../src/otp-field/index.js';

	let {
		scenario,
		tooltipDisabled = false,
		childBDisabled = false,
		otpValue = undefined as string | undefined,
		comboboxDefaultValue = null as string | null,
		onTooltipOpenChange,
	}: {
		scenario: string;
		tooltipDisabled?: boolean;
		childBDisabled?: boolean;
		otpValue?: string | undefined;
		comboboxDefaultValue?: string | null;
		onTooltipOpenChange?: (open: boolean, details: unknown) => void;
	} = $props();
</script>

{#if scenario === 'disclosure'}
	<Accordion.Root>
		<Accordion.Item value="one">
			<Accordion.Header>
				<Accordion.Trigger data-testid="accordion-trigger" disabled>One</Accordion.Trigger>
			</Accordion.Header>
			<Accordion.Panel>Panel</Accordion.Panel>
		</Accordion.Item>
	</Accordion.Root>
	<Collapsible.Root>
		<Collapsible.Trigger data-testid="collapsible-trigger" disabled>Toggle</Collapsible.Trigger>
		<Collapsible.Panel>Panel</Collapsible.Panel>
	</Collapsible.Root>
{:else if scenario === 'tooltip'}
	<Tooltip.Root disabled={tooltipDisabled} openDelay={0} onOpenChange={onTooltipOpenChange}>
		<Tooltip.Trigger data-testid="tooltip-trigger" disabled={false}>Hover</Tooltip.Trigger>
		<Tooltip.Portal>
			<Tooltip.Positioner>
				<Tooltip.Popup data-testid="tooltip-popup">Tip</Tooltip.Popup>
			</Tooltip.Positioner>
		</Tooltip.Portal>
	</Tooltip.Root>
{:else if scenario === 'checkbox-group'}
	<CheckboxGroup allValues={['a', 'b']} defaultValue={['b']}>
		<Checkbox.Root data-testid="parent" parent aria-label="All" />
		<Checkbox.Root data-testid="child-a" value="a" aria-label="A" />
		<Checkbox.Root data-testid="child-b" value="b" aria-label="B" disabled={childBDisabled} />
	</CheckboxGroup>
{:else if scenario === 'combobox'}
	<Combobox.Root defaultValue={comboboxDefaultValue}>
		<Combobox.Input data-testid="combobox-input" aria-label="Fruit" />
		<Combobox.Portal>
			<Combobox.Positioner>
				<Combobox.Popup data-testid="combobox-popup">
					<Combobox.List>
						<Combobox.Item data-testid="combobox-apple" value="apple" label="Apple " />
						<Combobox.Item data-testid="combobox-banana" value="banana" label="Banana" />
					</Combobox.List>
				</Combobox.Popup>
			</Combobox.Positioner>
		</Combobox.Portal>
	</Combobox.Root>
{:else if scenario === 'number-field'}
	<form id="other-form"></form>
	<form data-testid="ancestor-form">
		<NumberField.Root
			form="other-form"
			name="qty"
			required
			defaultValue={16384}
			step={0.01}
			min={0}
		>
			<NumberField.Input data-testid="number-input" aria-label="Amount" />
			<NumberField.Increment data-testid="number-increment" />
		</NumberField.Root>
	</form>
{:else if scenario === 'otp'}
	<OTPField.Root length={4} value={otpValue}>
		<OTPField.Input data-testid="otp-0" />
		<OTPField.Input data-testid="otp-1" />
		<OTPField.Input data-testid="otp-2" />
		<OTPField.Input data-testid="otp-3" />
	</OTPField.Root>
{:else if scenario === 'drawer'}
	<Drawer.Root defaultOpen>
		<Drawer.Portal>
			<Drawer.Backdrop data-testid="drawer-backdrop" />
			<Drawer.Popup>
				<Drawer.Title>Drawer</Drawer.Title>
			</Drawer.Popup>
		</Drawer.Portal>
	</Drawer.Root>
{:else if scenario === 'meter'}
	<Meter.Root value={0.3} format={{ style: 'percent', maximumFractionDigits: 0 }} min={0} max={1}>
		<Meter.Value data-testid="meter-value" />
	</Meter.Root>
{:else if scenario === 'context-menu'}
	<ContextMenu.Root>
		<ContextMenu.Trigger data-testid="context-trigger">Right click</ContextMenu.Trigger>
		<ContextMenu.Portal>
			<ContextMenu.Positioner>
				<ContextMenu.Popup data-testid="context-popup">
					<ContextMenu.Item data-testid="context-item">Copy</ContextMenu.Item>
				</ContextMenu.Popup>
			</ContextMenu.Positioner>
		</ContextMenu.Portal>
	</ContextMenu.Root>
{/if}
