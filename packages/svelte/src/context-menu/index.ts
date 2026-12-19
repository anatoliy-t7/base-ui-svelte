import Root from './context-menu-root.svelte';
import Trigger from './context-menu-trigger.svelte';
import Portal from './context-menu-portal.svelte';
import Backdrop from './context-menu-backdrop.svelte';
import Positioner from './context-menu-positioner.svelte';
import Popup from './context-menu-popup.svelte';
import Arrow from './context-menu-arrow.svelte';
import Viewport from './context-menu-viewport.svelte';
import Item from './context-menu-item.svelte';
import LinkItem from './context-menu-link-item.svelte';
import SubmenuRoot from './context-menu-submenu-root.svelte';
import SubmenuTrigger from './context-menu-submenu-trigger.svelte';
import CheckboxItem from './context-menu-checkbox-item.svelte';
import CheckboxItemIndicator from './context-menu-checkbox-item-indicator.svelte';
import RadioGroup from './context-menu-radio-group.svelte';
import RadioItem from './context-menu-radio-item.svelte';
import RadioItemIndicator from './context-menu-radio-item-indicator.svelte';
import Separator from './context-menu-separator.svelte';
import Group from './context-menu-group.svelte';
import GroupLabel from './context-menu-group-label.svelte';

// Explicit type: generic parts (RadioGroup, RadioItem) can't be named in inferred declarations.
export const ContextMenu: {
	Root: typeof Root;
	Trigger: typeof Trigger;
	Portal: typeof Portal;
	Backdrop: typeof Backdrop;
	Positioner: typeof Positioner;
	Popup: typeof Popup;
	Arrow: typeof Arrow;
	Viewport: typeof Viewport;
	Item: typeof Item;
	LinkItem: typeof LinkItem;
	SubmenuRoot: typeof SubmenuRoot;
	SubmenuTrigger: typeof SubmenuTrigger;
	CheckboxItem: typeof CheckboxItem;
	CheckboxItemIndicator: typeof CheckboxItemIndicator;
	RadioGroup: typeof RadioGroup;
	RadioItem: typeof RadioItem;
	RadioItemIndicator: typeof RadioItemIndicator;
	Separator: typeof Separator;
	Group: typeof Group;
	GroupLabel: typeof GroupLabel;
} = {
	Root,
	Trigger,
	Portal,
	Backdrop,
	Positioner,
	Popup,
	Arrow,
	Viewport,
	Item,
	LinkItem,
	SubmenuRoot,
	SubmenuTrigger,
	CheckboxItem,
	CheckboxItemIndicator,
	RadioGroup,
	RadioItem,
	RadioItemIndicator,
	Separator,
	Group,
	GroupLabel,
};

export type {
	ContextMenuRootProps,
	ContextMenuTriggerProps,
	ContextMenuPortalProps,
	ContextMenuBackdropProps,
	ContextMenuPositionerProps,
	ContextMenuPopupProps,
	ContextMenuArrowProps,
	ContextMenuViewportProps,
	ContextMenuItemProps,
	ContextMenuLinkItemProps,
	ContextMenuSubmenuRootProps,
	ContextMenuSubmenuTriggerProps,
	ContextMenuCheckboxItemProps,
	ContextMenuCheckboxItemIndicatorProps,
	ContextMenuRadioGroupProps,
	ContextMenuRadioItemProps,
	ContextMenuRadioItemIndicatorProps,
	ContextMenuSeparatorProps,
	ContextMenuGroupProps,
	ContextMenuGroupLabelProps,
	ContextMenuContext,
} from './types.js';
