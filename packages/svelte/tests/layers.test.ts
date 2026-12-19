import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import LayersTest from './layers.test.svelte';

async function openBoth(user: ReturnType<typeof userEvent.setup>) {
	await user.click(screen.getByTestId('popover-trigger'));
	await waitFor(() => expect(screen.getByTestId('popover-popup')).toBeInTheDocument());
	await user.click(screen.getByTestId('dialog-trigger'));
	await waitFor(() => expect(screen.getByTestId('dialog-popup')).toBeInTheDocument());
}

describe('dismiss layers', () => {
	it('Escape closes only the topmost layer', async () => {
		const user = userEvent.setup();
		const onPopoverOpenChange = vi.fn();
		const onDialogOpenChange = vi.fn();
		render(LayersTest, { onPopoverOpenChange, onDialogOpenChange });
		await openBoth(user);

		// Focus on body: Escape still reaches the document listeners.
		(document.activeElement as HTMLElement | null)?.blur();
		await user.keyboard('{Escape}');

		await waitFor(() => expect(screen.queryByTestId('dialog-popup')).toBeNull());
		expect(onDialogOpenChange).toHaveBeenLastCalledWith(
			false,
			expect.objectContaining({ reason: 'escape-key' }),
		);
		expect(onPopoverOpenChange).not.toHaveBeenCalledWith(false, expect.anything());
		expect(screen.getByTestId('popover-popup')).toBeInTheDocument();
	});

	it('ignores presses inside a layer opened later', async () => {
		const user = userEvent.setup();
		const onPopoverOpenChange = vi.fn();
		render(LayersTest, { onPopoverOpenChange });
		await openBoth(user);

		await user.click(screen.getByTestId('dialog-button'));
		expect(onPopoverOpenChange).not.toHaveBeenCalledWith(false, expect.anything());
		expect(screen.getByTestId('popover-popup')).toBeInTheDocument();
	});

	it('ignores Escape during an IME composition', async () => {
		const user = userEvent.setup();
		const onPopoverOpenChange = vi.fn();
		render(LayersTest, { onPopoverOpenChange });
		await user.click(screen.getByTestId('popover-trigger'));
		await waitFor(() => expect(screen.getByTestId('popover-popup')).toBeInTheDocument());

		fireEvent.keyDown(document, { key: 'Escape', isComposing: true });
		expect(screen.getByTestId('popover-popup')).toBeInTheDocument();

		// A dropped composition reports `isComposing: false`; Escape dismisses again.
		fireEvent.keyDown(document, { key: 'Escape' });
		await waitFor(() => expect(screen.queryByTestId('popover-popup')).toBeNull());
	});

	it('ignores outside presses stopped before reaching their target', async () => {
		const user = userEvent.setup();
		const onPopoverOpenChange = vi.fn();
		render(LayersTest, { onPopoverOpenChange });
		await user.click(screen.getByTestId('popover-trigger'));
		await waitFor(() => expect(screen.getByTestId('popover-popup')).toBeInTheDocument());

		const outside = screen.getByTestId('outside');
		const stop = (event: Event) => event.stopPropagation();
		outside.parentElement?.addEventListener('pointerdown', stop, true);
		fireEvent.pointerDown(outside);
		outside.parentElement?.removeEventListener('pointerdown', stop, true);
		expect(screen.getByTestId('popover-popup')).toBeInTheDocument();

		// The next, unstopped press dismisses.
		fireEvent.pointerDown(outside);
		await waitFor(() => expect(screen.queryByTestId('popover-popup')).toBeNull());
		expect(onPopoverOpenChange).toHaveBeenLastCalledWith(
			false,
			expect.objectContaining({ reason: 'outside-press' }),
		);
	});

	it('treats a press on the document as outside without throwing', async () => {
		const user = userEvent.setup();
		render(LayersTest);
		await user.click(screen.getByTestId('popover-trigger'));
		await waitFor(() => expect(screen.getByTestId('popover-popup')).toBeInTheDocument());

		expect(() => fireEvent.pointerDown(document)).not.toThrow();
		await waitFor(() => expect(screen.queryByTestId('popover-popup')).toBeNull());
	});
});
