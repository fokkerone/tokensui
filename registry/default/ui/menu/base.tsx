"use client";

import * as React from "react";
import { withAsChild, type AsChildProp } from "@/registry/default/lib/as-child";
import { cn } from "@/registry/default/lib/utils";
import { Menu as MenuPrimitive } from "@base-ui/react";
import { Check, ChevronRight, Circle } from "lucide-react";
import styles from "./tokens.module.css";
import local from "./menu.module.css";

// Root - Groups all parts of the menu
function Menu({ ...props }: React.ComponentProps<typeof MenuPrimitive.Root>) {
  return <MenuPrimitive.Root data-slot="menu" {...props} />;
}

// Trigger - A button that opens the menu
function MenuTrigger({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Trigger> & AsChildProp) {
  return <MenuPrimitive.Trigger data-slot="menu-trigger" {...withAsChild(props, { nativeButton: true })} />;
}

// Portal - A portal element that moves the popup to a different part of the DOM
function MenuPortal({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Portal>) {
  return <MenuPrimitive.Portal data-slot="menu-portal" {...props} />;
}

// Backdrop - An overlay displayed beneath the menu popup
function MenuBackdrop({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Backdrop>) {
  return <MenuPrimitive.Backdrop data-slot="menu-backdrop" {...props} />;
}

// Positioner - Positions the menu popup against the trigger
function MenuPositioner({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Positioner>) {
  return <MenuPrimitive.Positioner data-slot="menu-positioner" {...props} />;
}

function MenuContent({
  className,
  children,
  showBackdrop = false,
  align,
  sideOffset = 4,
  alignOffset = 0,
  side,
  anchor,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Popup> & {
  align?: MenuPrimitive.Positioner.Props["align"];
  sideOffset?: MenuPrimitive.Positioner.Props["sideOffset"];
  alignOffset?: MenuPrimitive.Positioner.Props["alignOffset"];
  anchor?: MenuPrimitive.Positioner.Props["anchor"];
  side?: MenuPrimitive.Positioner.Props["side"];
  showBackdrop?: boolean;
}) {
  return (
    <MenuPortal>
      {showBackdrop && <MenuBackdrop />}
      <MenuPositioner
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        side={side}
        anchor={anchor}
      >
        <MenuPopup
          data-slot="menu-content"
          className={className}
          {...props}
        >
          {children}
        </MenuPopup>
      </MenuPositioner>
    </MenuPortal>
  );
}

// Popup - A container for the menu items
function MenuPopup({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Popup>) {
  return (
    <MenuPrimitive.Popup
      data-slot="menu-popup"
      {...props}
      className={cn(
        styles.root,
        `z-50 overflow-hidden border ${local.popup}`,
        "origin-[var(--transform-origin)] transition-[transform,scale,opacity] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[starting-style]:scale-90 data-[starting-style]:opacity-0",
        props.className,
      )}
    />
  );
}

// Arrow - Displays an element positioned against the menu anchor
function MenuArrow({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Arrow>) {
  return <MenuPrimitive.Arrow data-slot="menu-arrow" {...props} />;
}

// Item - An individual interactive item in the menu
function MenuItem({
  className,
  inset,
  variant,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Item> & {
  inset?: boolean;
  variant?: "destructive";
}) {
  return (
    <MenuPrimitive.Item
      data-slot="menu-item"
      {...props}
      className={cn(
        `relative flex cursor-default select-none items-center outline-hidden transition-colors data-disabled:pointer-events-none ${local.item}`,
        `[&_svg]:pointer-events-none [&_svg]:shrink-0`,
        inset && local.itemInset,
        styles.root,
        variant === "destructive" &&
          local.itemDestructive,
        className,
      )}
    />
  );
}

// Separator - A separator element accessible to screen readers
function MenuSeparator({
  className,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Separator>) {
  return (
    <MenuPrimitive.Separator
      data-slot="menu-separator"
      {...props}
      className={cn(`h-px ${local.separator}`, styles.root, className)}
    />
  );
}

// Group - Groups related menu items with the corresponding label
function MenuGroup({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.Group>) {
  return <MenuPrimitive.Group data-slot="menu-group" {...props} />;
}

// GroupLabel - An accessible label that is automatically associated with its parent group
function MenuGroupLabel({
  className,
  inset,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.GroupLabel> & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="menu-group-label"
      {...props}
      className={cn(
        local.groupLabel,
        styles.root,
        inset && local.groupLabelInset,
        className,
      )}
    />
  );
}

// RadioGroup - Groups related radio items
function MenuRadioGroup({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.RadioGroup>) {
  return <MenuPrimitive.RadioGroup data-slot="menu-radio-group" {...props} />;
}

// RadioItem - A menu item that works like a radio button in a given group
function MenuRadioItem({
  className,
  children,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.RadioItem>) {
  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-radio-item"
      {...props}
      className={cn(
        `relative flex cursor-default select-none items-center ps-6 outline-hidden transition-colors data-disabled:pointer-events-none ${local.radioItem}`,
        className,
      )}
    >
      <span className="absolute start-1.5 flex h-3.5 w-3.5 items-center justify-center">
        <MenuPrimitive.RadioItemIndicator>
          <Circle className={`h-1.5 w-1.5 ${local.circle}`} />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  );
}

// RadioItemIndicator - Indicates whether the radio item is selected
function MenuRadioItemIndicator({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.RadioItemIndicator>) {
  return (
    <MenuPrimitive.RadioItemIndicator
      data-slot="menu-radio-item-indicator"
      {...props}
    />
  );
}

// CheckboxItem - A menu item that toggles a setting on or off
function MenuCheckboxItem({
  className,
  children,
  checked,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.CheckboxItem>) {
  return (
    <MenuPrimitive.CheckboxItem
      data-slot="menu-checkbox-item"
      checked={checked}
      {...props}
      className={cn(
        `relative flex cursor-default select-none items-center outline-hidden transition-colors data-disabled:pointer-events-none ${local.checkboxItem}`,
        className,
      )}
    >
      <span className={`absolute start-2 flex h-3.5 w-3.5 items-center justify-center ${local.checkboxItemSpan}`}>
        <MenuPrimitive.CheckboxItemIndicator>
          <Check className={local.check} />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  );
}

// CheckboxItemIndicator - Indicates whether the checkbox item is ticked
function MenuCheckboxItemIndicator({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.CheckboxItemIndicator>) {
  return (
    <MenuPrimitive.CheckboxItemIndicator
      data-slot="menu-checkbox-item-indicator"
      {...props}
    />
  );
}

// SubmenuRoot - Groups all parts of a submenu
function MenuSubmenuRoot({
  ...props
}: React.ComponentProps<typeof MenuPrimitive.SubmenuRoot>) {
  return <MenuPrimitive.SubmenuRoot data-slot="menu-submenu-root" {...props} />;
}

// SubmenuTrigger - A menu item that opens a submenu
function MenuSubmenuTrigger({
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof MenuPrimitive.SubmenuTrigger> & {
  inset?: boolean;
}) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="menu-submenu-trigger"
      {...props}
      className={cn(
        `flex cursor-default select-none items-center outline-hidden ${local.submenuTrigger}`,
        `[&>svg]:pointer-events-none [&>svg]:shrink-0`,
        inset && local.submenuTriggerInset,
        className,
      )}
    >
      {children}
      <ChevronRight
        data-slot="menu-submenu-trigger-indicator"
        className={`ms-auto rtl:rotate-180 ${local.submenuTriggerIndicator}`}
      />
    </MenuPrimitive.SubmenuTrigger>
  );
}

// Shortcut - A shortcut display component
function MenuShortcut({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      data-slot="menu-shortcut"
      {...props}
      className={cn(
        `ms-auto ${local.shortcut}`,
        styles.root,
        className,
      )}
    />
  );
}

export {
  Menu,
  MenuContent,
  MenuTrigger,
  MenuPortal,
  MenuBackdrop,
  MenuPositioner,
  MenuPopup,
  MenuArrow,
  MenuItem,
  MenuSeparator,
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuRadioItemIndicator,
  MenuCheckboxItem,
  MenuCheckboxItemIndicator,
  MenuSubmenuRoot,
  MenuSubmenuTrigger,
  MenuShortcut,
};
