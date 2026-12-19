<script lang="ts">
	import { Dialog, Popover } from '../src/index.js';

	let {
		onPopoverOpenChange,
		onDialogOpenChange,
	}: {
		onPopoverOpenChange?: (open: boolean, eventDetails: unknown) => void;
		onDialogOpenChange?: (open: boolean, eventDetails: unknown) => void;
	} = $props();
</script>

<button data-testid="outside">Outside</button>
<Popover.Root onOpenChange={onPopoverOpenChange}>
	<Popover.Trigger data-testid="popover-trigger">Open popover</Popover.Trigger>
	<Popover.Portal>
		<Popover.Positioner>
			<Popover.Popup data-testid="popover-popup">
				<Popover.Title>Popover</Popover.Title>
				<Dialog.Root onOpenChange={onDialogOpenChange}>
					<Dialog.Trigger data-testid="dialog-trigger">Open dialog</Dialog.Trigger>
					<Dialog.Portal>
						<Dialog.Popup data-testid="dialog-popup">
							<Dialog.Title>Dialog</Dialog.Title>
							<button data-testid="dialog-button">Inside dialog</button>
						</Dialog.Popup>
					</Dialog.Portal>
				</Dialog.Root>
			</Popover.Popup>
		</Popover.Positioner>
	</Popover.Portal>
</Popover.Root>
