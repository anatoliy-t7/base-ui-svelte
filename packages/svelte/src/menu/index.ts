import Root from './menu-root.svelte';
import Trigger from './menu-trigger.svelte';
import Portal from './menu-portal.svelte';
import Backdrop from './menu-backdrop.svelte';
import Positioner from './menu-positioner.svelte';
import Popup from './menu-popup.svelte';
import Arrow from './menu-arrow.svelte';
import Viewport from './menu-viewport.svelte';
import Item from './menu-item.svelte';
import LinkItem from './menu-link-item.svelte';
import SubmenuRoot from './menu-submenu-root.svelte';
import SubmenuTrigger from './menu-submenu-trigger.svelte';
import CheckboxItem from './menu-checkbox-item.svelte';
import CheckboxItemIndicator from './menu-checkbox-item-indicator.svelte';
import RadioGroup from './menu-radio-group.svelte';
import RadioItem from './menu-radio-item.svelte';
import RadioItemIndicator from './menu-radio-item-indicator.svelte';
import Separator from './menu-separator.svelte';
import Group from './menu-group.svelte';
import GroupLabel from './menu-group-label.svelte';
import { createPopupHandle, PopupHandle } from '../internal/popup-handle.js';

export function createHandle<Payload = unknown>() {
	return createPopupHandle<Payload>();
}

export { PopupHandle as Handle };

// Explicit type: generic parts (RadioGroup, RadioItem) can't be named in inferred declarations.
export const Menu: {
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
	createHandle: typeof createHandle;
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
	createHandle,
};

export type {
	MenuRootProps,
	MenuTriggerProps,
	MenuPortalProps,
	MenuBackdropProps,
	MenuPositionerProps,
	MenuPopupProps,
	MenuArrowProps,
	MenuViewportProps,
	MenuItemProps,
	MenuLinkItemProps,
	MenuSubmenuRootProps,
	MenuSubmenuTriggerProps,
	MenuCheckboxItemProps,
	MenuCheckboxItemIndicatorProps,
	MenuRadioGroupProps,
	MenuRadioItemProps,
	MenuRadioItemIndicatorProps,
	MenuSeparatorProps,
	MenuGroupProps,
	MenuGroupLabelProps,
	MenuContext,
	MenuHandle,
} from './types.js';
