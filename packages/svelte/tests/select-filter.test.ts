import { render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';
import SelectFilterTest from './select-filter.test.svelte';

async function open(user: ReturnType<typeof userEvent.setup>) {
	await user.click(screen.getByTestId('trigger'));
	await waitFor(() => {
		expect(screen.getByTestId('input')).toHaveFocus();
	});
}

describe('Select filtering', () => {
	it('renders a dialog with a searchbox and a listbox', async () => {
		const user = userEvent.setup();
		render(SelectFilterTest);

		const trigger = screen.getByTestId('trigger');
		expect(trigger).toHaveAttribute('role', 'combobox');
		expect(trigger).toHaveAttribute('aria-haspopup', 'dialog');

		await open(user);
		expect(screen.getByTestId('popup')).toHaveAttribute('role', 'dialog');
		const input = screen.getByTestId('input');
		expect(input).toHaveAttribute('role', 'searchbox');
		expect(input).toHaveAttribute('aria-controls', screen.getByTestId('list').id);
	});

	it('hides items that do not match the query and shows Empty', async () => {
		const user = userEvent.setup();
		render(SelectFilterTest);
		await open(user);

		await user.keyboard('an');
		expect(screen.getByTestId('item-banana')).not.toHaveAttribute('hidden');
		expect(screen.getByTestId('item-apple')).toHaveAttribute('hidden');
		expect(screen.getByTestId('item-cherry')).toHaveAttribute('data-hidden');
		expect(screen.getByTestId('empty')).toBeEmptyDOMElement();

		await user.keyboard('zz');
		await waitFor(() => {
			expect(screen.getByTestId('empty')).toHaveTextContent('No fruits found');
		});
	});

	it('matches ignoring case and accents by default', async () => {
		const user = userEvent.setup();
		render(SelectFilterTest);
		await open(user);

		await user.keyboard('CHÉR');
		expect(screen.getByTestId('item-cherry')).not.toHaveAttribute('hidden');
		expect(screen.getByTestId('item-apple')).toHaveAttribute('hidden');
	});

	it('Clear resets the query, not the selected value', async () => {
		const user = userEvent.setup();
		render(SelectFilterTest);
		await open(user);
		await user.click(screen.getByTestId('item-apple'));
		await waitFor(() => {
			expect(screen.getByTestId('value')).toHaveTextContent('Apple');
		});

		await open(user);
		expect(screen.queryByTestId('clear')).toBeNull();
		await user.keyboard('ch');
		const clear = screen.getByTestId('clear');
		expect(clear).toHaveAttribute('tabindex', '-1');
		expect(clear).toHaveAttribute('aria-hidden', 'true');

		await user.click(clear);
		expect(screen.getByTestId('input')).toHaveValue('');
		expect(screen.getByTestId('input')).toHaveFocus();
		expect(screen.getByTestId('item-apple')).not.toHaveAttribute('hidden');
		expect(screen.getByTestId('value')).toHaveTextContent('Apple');
	});

	it('selects the highlighted item with Enter and closes', async () => {
		const user = userEvent.setup();
		render(SelectFilterTest);
		await open(user);

		await user.keyboard('ch');
		await user.keyboard('{ArrowDown}');
		expect(screen.getByTestId('item-cherry')).toHaveAttribute('data-highlighted');
		expect(screen.getByTestId('input')).toHaveAttribute(
			'aria-activedescendant',
			screen.getByTestId('item-cherry').id,
		);

		await user.keyboard('{Enter}');
		await waitFor(() => {
			expect(screen.queryByTestId('popup')).toBeNull();
		});
		expect(screen.getByTestId('value')).toHaveTextContent('Cherry');
		expect(screen.getByTestId('trigger')).toHaveFocus();
	});

	it('does not submit the form on Enter with no highlighted item', async () => {
		const user = userEvent.setup();
		const onSubmit = vi.fn();
		render(SelectFilterTest, { onSubmit });
		await open(user);

		await user.keyboard('zz{Enter}');
		expect(onSubmit).not.toHaveBeenCalled();
		expect(screen.getByTestId('popup')).toBeInTheDocument();
	});

	it('highlights the first match with autoHighlight', async () => {
		const user = userEvent.setup();
		render(SelectFilterTest, { autoHighlight: true });
		await open(user);

		await user.keyboard('an');
		expect(screen.getByTestId('item-banana')).toHaveAttribute('data-highlighted');
	});

	it('opens on the last item with ArrowUp', async () => {
		const user = userEvent.setup();
		render(SelectFilterTest);
		screen.getByTestId('trigger').focus();
		await user.keyboard('{ArrowUp}');
		await waitFor(() => {
			expect(screen.getByTestId('item-cherry')).toHaveAttribute('data-highlighted');
		});
	});

	it('multiple mode stays open, clears the query and keeps the item highlighted', async () => {
		const user = userEvent.setup();
		render(SelectFilterTest, { multiple: true });
		await open(user);

		await user.keyboard('ban');
		await user.click(screen.getByTestId('item-banana'));

		expect(screen.getByTestId('popup')).toBeInTheDocument();
		expect(screen.getByTestId('input')).toHaveValue('');
		expect(screen.getByTestId('item-apple')).not.toHaveAttribute('hidden');
		expect(screen.getByTestId('item-banana')).toHaveAttribute('aria-selected', 'true');
		expect(screen.getByTestId('item-banana')).toHaveAttribute('data-highlighted');
	});

	it('supports a controlled query', async () => {
		const user = userEvent.setup();
		const onQueryChange = vi.fn();
		const { rerender } = render(SelectFilterTest, { query: 'ch', onQueryChange });
		await open(user);

		expect(screen.getByTestId('input')).toHaveValue('ch');
		expect(screen.getByTestId('item-apple')).toHaveAttribute('hidden');

		await user.keyboard('e');
		expect(onQueryChange).toHaveBeenLastCalledWith(
			'che',
			expect.objectContaining({ reason: 'input-change' }),
		);

		await rerender({ query: '', onQueryChange });
		expect(screen.getByTestId('item-apple')).not.toHaveAttribute('hidden');
	});

	it('resets the query after the popup closes', async () => {
		const user = userEvent.setup();
		const onQueryChange = vi.fn();
		render(SelectFilterTest, { onQueryChange });
		await open(user);

		await user.keyboard('ch{Escape}');
		await waitFor(() => {
			expect(screen.queryByTestId('popup')).toBeNull();
		});
		expect(onQueryChange).toHaveBeenLastCalledWith(
			'',
			expect.objectContaining({ reason: 'popup-close' }),
		);
		expect(screen.getByTestId('trigger')).toHaveFocus();
	});

	it('shows every item when filter is null', async () => {
		const user = userEvent.setup();
		render(SelectFilterTest, { filter: null });
		await open(user);

		await user.keyboard('zz');
		expect(screen.getByTestId('item-apple')).not.toHaveAttribute('hidden');
	});

	it('has no axe violations when open', async () => {
		const user = userEvent.setup();
		const { container } = render(SelectFilterTest);
		await open(user);
		expect(await axe(container)).toHaveNoViolations();
		// The popup is portaled out of the container; check it too (page landmarks aside).
		expect(
			await axe(screen.getByTestId('popup'), { rules: { region: { enabled: false } } }),
		).toHaveNoViolations();
	});
});
