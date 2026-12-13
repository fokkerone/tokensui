import { cva } from "class-variance-authority";
import tokenStyles from "./tokens.module.css";
import local from "./context-menu.module.css";

const contextMenuItemClasses = `relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:ps-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${tokenStyles.root} ${local.item}`;

const contextMenuContentClasses = `outline-none data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--available-height) min-w-[8rem] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md ${tokenStyles.root} ${local.content}`;

const contextMenuPopup = `outline-none data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--available-height) min-w-[8rem] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md ${tokenStyles.root} ${local.popup}`;

const subMenuTriggerClasses = `flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[inset]:pl-8 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${tokenStyles.root} ${local.subMenuTrigger}`;

const contextMenuCheckboxItemClasses = `relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pe-2 ps-7 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${tokenStyles.root} ${local.checkboxItem}`;

const contextMenuSubMenuClasses = `outline-none data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--available-height) min-w-[8rem] origin-(--transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md ${tokenStyles.root} ${local.subMenu}`;

const contextMenuLabelClasses = `px-2 py-1.5 text-xs font-medium data-[inset]:ps-7 ${tokenStyles.root} ${local.label}`;

const contextMenuRadioClasses = `relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pe-2 ps-7 pe-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${tokenStyles.root} ${local.radio}`;

const contextMenuSepartorClasses = `-mx-1 my-1 h-px ${tokenStyles.root} ${local.separtor}`;

const contextMenuShortcutClasses = `ms-auto text-xs tracking-widest ${tokenStyles.root} ${local.shortcut}`;

export {
  contextMenuItemClasses,
  contextMenuContentClasses,
  subMenuTriggerClasses,
  contextMenuCheckboxItemClasses,
  contextMenuSubMenuClasses,
  contextMenuLabelClasses,
  contextMenuRadioClasses,
  contextMenuSepartorClasses,
  contextMenuShortcutClasses,
};
