import { cva } from "class-variance-authority";

const contextMenuItemClasses = `
    focus:bg-accent focus:text-accent-foreground 
    data-[variant=destructive]:text-destructive-foreground data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:ps-7 [&_svg]:pointer-events-none 
    [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`;

const contextMenuContentClasses = `
    bg-popover outline-none text-popover-foreground data-[state=open]:animate-in 
    data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-context-menu-content-available-height) min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md`;

const contextMenuPopup = `
    bg-popover outline-none text-popover-foreground 
    data-[state=open]:animate-in data-[state=closed]:animate-out 
    data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 
    data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 
    data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-context-menu-content-available-height) min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md
`;

const subMenuTriggerClasses = `
focus:bg-accent focus:text-accent-foreground 
data-[state=open]:bg-accent data-[state=open]:text-accent-foreground 
flex cursor-default items-center rounded-sm px-2 py-1.5 text-sm 
outline-hidden select-none data-[inset]:pl-8 
[&_svg]:pointer-events-none [&_svg]:shrink-0 
[&_svg:not([class*='size-'])]:size-4
`;

const contextMenuCheckboxItemClasses = `
focus:bg-accent focus:text-accent-foreground 
relative flex cursor-default items-center gap-2 rounded-sm py-1.5 
pe-2 ps-7 text-sm outline-hidden select-none 
data-[disabled]:pointer-events-none 
data-[disabled]:opacity-50 
[&_svg]:pointer-events-none [&_svg]:shrink-0 
[&_svg:not([class*='size-'])]:size-4
`;

const contextMenuSubMenuClasses = `bg-popover outline-none text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 max-h-(--radix-context-menu-content-available-height) min-w-[8rem] origin-(--radix-context-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border p-1 shadow-md`;

const contextMenuLabelClasses = `text-muted-foreground px-2 py-1.5 text-xs font-medium data-[inset]:ps-7`;

const contextMenuRadioClasses = `focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pe-2 ps-7 pe-2 text-sm outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`;

const contextMenuSepartorClasses = `bg-border -mx-1 my-1 h-px`;

const contextMenuShortcutClasses = `text-muted-foreground ms-auto text-xs tracking-widest`;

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
