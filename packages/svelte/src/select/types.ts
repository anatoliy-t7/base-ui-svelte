import type { Snippet } from 'svelte';
import type {
	HTMLAttributes,
	HTMLButtonAttributes,
	HTMLInputAttributes,
	HTMLLabelAttributes,
} from 'svelte/elements';
import type { OpenChangeReason } from '../internal/controllable.svelte.js';
import type { SharedPositionerProps } from '../internal/floating.svelte.js';
import type { createPresence } from '../internal/presence.svelte.js';

export type SelectValue = string | string[] | null;

export type SelectCollectionItem = {
	readonly value: string;
	readonly label: string;
};

export type SelectItemsProp = ReadonlyArray<{
	readonly value: string;
	readonly label?: string;
}>;

export type SelectItemEntry = {
	readonly id: string;
	readonly value: string;
	label: string;
	readonly element: HTMLElement;
};

export type SelectRefs = {
	trigger: HTMLElement | null;
	popup: HTMLElement | null;
	positioner: HTMLElement | null;
	list: HTMLElement | null;
	arrow: HTMLElement | null;
};

export type SelectContext = {
	readonly value: SelectValue;
	setValue(value: SelectValue, event: Event): void;
	readonly open: boolean;
	/**
	 * Opens or closes the popup. `highlight` picks the item highlighted on open
	 * when nothing is selected (`'last'` for ArrowUp).
	 */
	setOpen(open: boolean, reason: OpenChangeReason, highlight?: 'first' | 'last'): void;
	registerItem(id: string, value: string, element: HTMLElement): () => void;
	setItemLabel(value: string, label: string): void;
	readonly highlighted: string | null;
	setHighlighted(value: string | null, reason?: SelectHighlightReason): void;
	readonly items: SelectItemEntry[];
	getVisibleItems(): SelectItemEntry[];
	/** Whether an item is shown under the current filter query. */
	isItemVisible(value: string): boolean;
	/** Filtering state when wrapped in `Select.FilterProvider`, otherwise `undefined`. */
	readonly filter: SelectFilterContext | undefined;
	getItemId(value: string): string;
	readonly triggerId: string;
	readonly listId: string;
	readonly labelId: string | undefined;
	setLabelId(id: string | undefined): void;
	readonly refs: SelectRefs;
	readonly presence: ReturnType<typeof createPresence>;
	readonly disabled: boolean;
	readonly readOnly: boolean;
	readonly required: boolean;
	readonly form: string | undefined;
	readonly highlightItemOnHover: boolean;
	readonly name: string | undefined;
	readonly multiple: boolean;
	readonly modal: boolean;
	isSelected(value: string): boolean;
	getSelectedValues(): string[];
	getSelectedLabel(): string | null;
	getLabelForValue(value: string): string;
	readonly collectionItems: ReadonlyArray<SelectCollectionItem>;
	selectItem(value: string, event: Event): void;
};

export type SelectHighlightReason = 'none' | 'keyboard' | 'pointer' | 'filter';

export type SelectFilterChangeReason =
	| 'input-change'
	| 'input-clear'
	| 'clear-press'
	| 'popup-close';

export type SelectFilterChangeEventDetails = {
	readonly reason: SelectFilterChangeReason;
	/** In multiple mode with `input-clear`, whether an item press caused the clear. */
	readonly isItemPress?: boolean | undefined;
	readonly event?: Event | undefined;
};

export type SelectFilterContext = {
	/** The current filter query. */
	readonly query: string;
	setQuery(query: string, details: SelectFilterChangeEventDetails): void;
	/** Whether an item label matches the current query. */
	matches(label: string): boolean;
	readonly autoHighlight: boolean | 'always';
	/** Whether the consumer filters items itself (`filter={null}`). */
	readonly external: boolean;
	readonly inputId: string;
	/** The `Select.Input` element, registered while mounted. */
	input: HTMLInputElement | null;
};

export type SelectItemContext = {
	readonly value: string;
	readonly selected: boolean;
	readonly highlighted: boolean;
	readonly disabled: boolean;
	setLabel(label: string): void;
};

export type SelectGroupContext = {
	readonly labelId: string | undefined;
	setLabelId(id: string | undefined): void;
};

export type SelectRootProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
	value?: SelectValue | undefined;
	defaultValue?: SelectValue;
	onValueChange?: ((value: SelectValue, event: Event) => void) | undefined;
	open?: boolean | undefined;
	defaultOpen?: boolean;
	onOpenChange?: ((open: boolean, eventDetails: { reason: OpenChangeReason }) => void) | undefined;
	disabled?: boolean;
	name?: string | undefined;
	multiple?: boolean;
	/**
	 * Whether the select enters a modal state when open.
	 * When `true`, document scroll is locked while open.
	 * @default true
	 */
	modal?: boolean;
	onOpenChangeComplete?: ((open: boolean) => void) | undefined;
	form?: string | undefined;
	/**
	 * Whether the user should be unable to choose a different option.
	 * The popup can still open and be browsed; selection and typeahead commits stay blocked.
	 * @default false
	 */
	readOnly?: boolean;
	required?: boolean;
	autoComplete?: HTMLInputAttributes['autocomplete'];
	highlightItemOnHover?: boolean;
	itemToStringLabel?: ((itemValue: string) => string) | undefined;
	itemToStringValue?: ((itemValue: string) => string) | undefined;
	isItemEqualToValue?: ((itemValue: string, value: string) => boolean) | undefined;
	items?: SelectItemsProp | undefined;
	/** Called when the highlighted item changes. */
	onItemHighlighted?:
		| ((value: string | null, eventDetails: { reason: SelectHighlightReason }) => void)
		| undefined;
	children?: Snippet<[{ value: SelectValue; open: boolean; disabled: boolean }]>;
};

export type SelectLabelProps = Omit<HTMLLabelAttributes, 'children'> & {
	children?: Snippet;
};

export type SelectTriggerProps = Omit<HTMLButtonAttributes, 'children' | 'disabled'> & {
	render?: string;
	disabled?: boolean;
	children?: Snippet;
};

export type SelectValueProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
	placeholder?: string;
	children?: Snippet<[SelectValue]>;
};

export type SelectIconProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
	children?: Snippet;
};

export type SelectPortalProps = {
	container?: HTMLElement | string | null;
	keepMounted?: boolean;
	children?: Snippet;
};

export type SelectBackdropProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
	render?: string;
	children?: Snippet;
};

export type SelectPositionerProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> &
	SharedPositionerProps & {
		alignItemWithTrigger?: boolean;
		children?: Snippet;
	};

export type SelectPopupProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
	render?: string;
	children?: Snippet;
};

export type SelectArrowProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
	children?: Snippet;
};

export type SelectListProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
	children?: Snippet;
};

export type SelectItemProps = Omit<HTMLAttributes<HTMLDivElement>, 'children' | 'value'> & {
	value: string;
	disabled?: boolean;
	children?: Snippet<[{ selected: boolean; highlighted: boolean; disabled: boolean }]>;
};

export type SelectItemTextProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
	children?: Snippet;
};

export type SelectItemIndicatorProps = Omit<HTMLAttributes<HTMLSpanElement>, 'children'> & {
	children?: Snippet;
};

export type SelectSeparatorProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'>;

export type SelectGroupProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
	children?: Snippet;
};

export type SelectGroupLabelProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
	children?: Snippet;
};

export type SelectScrollUpArrowProps = Omit<HTMLButtonAttributes, 'children'> & {
	children?: Snippet;
};

export type SelectScrollDownArrowProps = Omit<HTMLButtonAttributes, 'children'> & {
	children?: Snippet;
};

export type SelectFilterProviderProps = {
	/**
	 * Matches items against the query. Receives each item's label and the trimmed query.
	 * Defaults to a case-, accent- and punctuation-insensitive `contains`.
	 * Pass `null` when rendering filtered items yourself.
	 */
	filter?: ((text: string, query: string) => boolean) | null | undefined;
	/**
	 * Whether filtering highlights the first matching item automatically.
	 * - `true`: while the query is not empty.
	 * - `'always'`: even when the query is empty.
	 * @default false
	 */
	autoHighlight?: boolean | 'always' | undefined;
	/** Locale the default `filter` uses. Defaults to the runtime locale. */
	locale?: Intl.LocalesArgument | undefined;
	/** The filter query (not the selected value). Use when controlled. */
	value?: string | undefined;
	/** The initial filter query. Use when uncontrolled. @default '' */
	defaultValue?: string | undefined;
	/** Called when the filter query changes. */
	onValueChange?:
		| ((value: string, eventDetails: SelectFilterChangeEventDetails) => void)
		| undefined;
	/** The `Select.Root` to make filterable. */
	children?: Snippet;
};

export type SelectInputProps = Omit<HTMLInputAttributes, 'children' | 'value' | 'type'>;

export type SelectClearProps = Omit<HTMLButtonAttributes, 'children'> & {
	children?: Snippet;
};

export type SelectEmptyProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
	children?: Snippet;
};
