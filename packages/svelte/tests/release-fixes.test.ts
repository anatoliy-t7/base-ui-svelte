import { fireEvent, render, screen, waitFor } from '@testing-library/svelte';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { addDecimal, snapToStep } from '../src/number-field/utils/decimal.js';
import { parseNumber } from '../src/number-field/utils/parse.js';
import Harness from './release-fixes.test.svelte';

describe('Base UI v1.10.0 fixes', () => {
	it("reflects a trigger's own disabled in data-disabled (Accordion, Collapsible)", () => {
		render(Harness, { scenario: 'disclosure' });
		for (const id of ['accordion-trigger', 'collapsible-trigger']) {
			const trigger = screen.getByTestId(id);
			expect(trigger).toBeDisabled();
			expect(trigger).toHaveAttribute('data-disabled');
		}
	});

	it('keeps a tooltip trigger disabled when the root is disabled', async () => {
		const user = userEvent.setup();
		const onTooltipOpenChange = vi.fn();
		render(Harness, { scenario: 'tooltip', tooltipDisabled: true, onTooltipOpenChange });
		const trigger = screen.getByTestId('tooltip-trigger');
		expect(trigger).toHaveAttribute('data-disabled');

		await user.hover(trigger);
		trigger.focus();
		await new Promise((resolve) => setTimeout(resolve, 20));
		expect(screen.queryByTestId('tooltip-popup')).toBeNull();
		expect(onTooltipOpenChange).not.toHaveBeenCalled();
	});

	it('closes an open tooltip with reason "disabled" when the root becomes disabled', async () => {
		const onTooltipOpenChange = vi.fn();
		const { rerender } = render(Harness, { scenario: 'tooltip', onTooltipOpenChange });
		screen.getByTestId('tooltip-trigger').focus();
		await waitFor(() => expect(screen.getByTestId('tooltip-popup')).toBeInTheDocument());

		await rerender({ scenario: 'tooltip', tooltipDisabled: true, onTooltipOpenChange });
		expect(onTooltipOpenChange).toHaveBeenLastCalledWith(
			false,
			expect.objectContaining({ reason: 'disabled' }),
		);
	});

	it('a parent checkbox press never changes a disabled child', async () => {
		const user = userEvent.setup();
		render(Harness, { scenario: 'checkbox-group', childBDisabled: true });
		const parent = screen.getByTestId('parent');
		const childA = screen.getByTestId('child-a');
		const childB = screen.getByTestId('child-b');
		expect(childB).toHaveAttribute('aria-checked', 'true');

		// Checks the enabled child; the disabled one keeps its state.
		await user.click(parent);
		expect(childA).toHaveAttribute('aria-checked', 'true');
		expect(childB).toHaveAttribute('aria-checked', 'true');

		// Clears enabled children only.
		await user.click(parent);
		expect(childA).toHaveAttribute('aria-checked', 'false');
		expect(childB).toHaveAttribute('aria-checked', 'true');

		// Every press does something.
		await user.click(parent);
		expect(childA).toHaveAttribute('aria-checked', 'true');
	});

	it('shows every combobox option on open when the selected label has surrounding spaces', async () => {
		const user = userEvent.setup();
		render(Harness, { scenario: 'combobox' });
		const input = screen.getByTestId('combobox-input');
		await user.click(input);
		await user.keyboard('{ArrowDown}');
		await waitFor(() => expect(screen.getByTestId('combobox-popup')).toBeInTheDocument());
		await user.click(screen.getByTestId('combobox-apple'));
		await waitFor(() => expect(input).toHaveValue('Apple '));
		await waitFor(() => expect(screen.queryByTestId('combobox-popup')).toBeNull());

		// Reopening without typing shows every option.
		input.focus();
		await user.keyboard('{ArrowDown}');
		await waitFor(() => expect(screen.getByTestId('combobox-popup')).toBeInTheDocument());
		expect(screen.getByTestId('combobox-banana')).not.toHaveAttribute('hidden');

		// A real query still filters.
		await user.clear(input);
		await user.keyboard('Ban');
		await waitFor(() => expect(screen.getByTestId('combobox-apple')).toHaveAttribute('hidden'));
	});

	it('Space in an empty combobox input selects the highlighted item', async () => {
		const user = userEvent.setup();
		render(Harness, { scenario: 'combobox' });
		const input = screen.getByTestId('combobox-input');
		await user.click(input);
		await user.keyboard('{ArrowDown}');
		await waitFor(() => expect(screen.getByTestId('combobox-popup')).toBeInTheDocument());
		await waitFor(() =>
			expect(screen.getByTestId('combobox-apple')).toHaveAttribute('data-highlighted'),
		);
		await user.keyboard(' ');
		await waitFor(() => expect(input).toHaveValue('Apple '));
	});

	it('associates the visible number input with the `form` prop and steps decimals exactly', async () => {
		const user = userEvent.setup();
		render(Harness, { scenario: 'number-field' });
		const input = screen.getByTestId('number-input');
		expect(input).toHaveAttribute('form', 'other-form');

		await user.click(screen.getByTestId('number-increment'));
		expect(input).toHaveValue('16,384.01');
	});

	it('moves OTP focus to the first empty slot when the value shrinks externally', async () => {
		const { rerender } = render(Harness, { scenario: 'otp', otpValue: '1234' });
		screen.getByTestId('otp-3').focus();
		await rerender({ scenario: 'otp', otpValue: '' });
		await waitFor(() => expect(screen.getByTestId('otp-0')).toHaveFocus());
	});

	it('does not pull focus into the OTP field from elsewhere', async () => {
		const { rerender } = render(Harness, { scenario: 'otp', otpValue: '1234' });
		(document.activeElement as HTMLElement | null)?.blur();
		await rerender({ scenario: 'otp', otpValue: '' });
		expect(document.body).toHaveFocus();
	});

	it('exposes swipe variables on Drawer.Backdrop', () => {
		render(Harness, { scenario: 'drawer' });
		const style = screen.getByTestId('drawer-backdrop').getAttribute('style') ?? '';
		expect(style).toContain('--drawer-swipe-strength');
		expect(style).toContain('--drawer-swipe-progress');
	});

	it('formats meter values after mount', async () => {
		render(Harness, { scenario: 'meter' });
		await waitFor(() => expect(screen.getByTestId('meter-value')).toHaveTextContent('30%'));
	});

	it('keeps a context menu open on ArrowLeft from a top-level item', async () => {
		render(Harness, { scenario: 'context-menu' });
		fireEvent.contextMenu(screen.getByTestId('context-trigger'), { clientX: 10, clientY: 10 });
		await waitFor(() => expect(screen.getByTestId('context-popup')).toBeInTheDocument());
		fireEvent.keyDown(screen.getByTestId('context-item'), { key: 'ArrowLeft' });
		await new Promise((resolve) => setTimeout(resolve, 20));
		expect(screen.getByTestId('context-popup')).toBeInTheDocument();
	});
});

describe('NumberField parsing (v1.10.0)', () => {
	it.each([
		['-R$ 14,00', 'pt-BR', { style: 'currency', currency: 'BRL' }, -14],
		['($13.00)', 'en-US', { style: 'currency', currency: 'USD', currencySign: 'accounting' }, -13],
		['1 234,56', 'de', undefined, 1234.56],
		['1 234.56', 'en-US', undefined, 1234.56],
	] as const)('parses %s', (text, locale, options, expected) => {
		expect(parseNumber(text, locale, options as Intl.NumberFormatOptions | undefined)).toBe(
			expected,
		);
	});

	it('adds decimals exactly', () => {
		expect(addDecimal(16384, 0.01)).toBe(16384.01);
		expect(addDecimal(0.1, 0.2)).toBe(0.3);
		expect(snapToStep(16384.01, 0, 0.01)).toBe(16384.01);
		expect(snapToStep(0.35, 0, 0.1)).toBe(0.4);
	});
});
