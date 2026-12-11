import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

/**
 * Menubar variants — Tier 3
 * Token vars come from ./tokens.module.css (see ./tokens.ts for the var name map).
 *
 * Base UI uses data-[popup-open] / data-[open]; Radix uses data-[state=open].
 * The two implementations have divergent spacing, so they get separate cvas.
 */

// ── Base UI implementation ─────────────────────────────────────────────────

export const menubarVariantsBase = cva(
  `bg-background flex h-(--c-menubar-height) items-center gap-1 rounded-md border p-1 shadow-xs ${styles.root}`,
)

export const menubarTriggerVariantsBase = cva(
  `cursor-pointer focus:bg-accent focus:text-accent-foreground data-[popup-open]:bg-accent data-[open]:text-accent-foreground flex items-center rounded-(--c-menubar-item-radius) px-(--c-menubar-item-px) py-(--c-menubar-item-py) text-(length:--c-menubar-item-text) leading-5 font-medium outline-hidden select-none ${styles.root}`,
)

export const menubarPopupVariantsBase = cva(
  `${styles.root} bg-popover text-popover-foreground data-[open]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[open]:fade-in-0 data-[closed]:zoom-out-95 data-[open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[12rem] origin-(--transform-origin) overflow-hidden rounded-md border p-1 shadow-md`,
)

export const menubarItemVariantsBase = cva(
  `focus:bg-accent focus:text-accent-foreground data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 dark:data-[variant=destructive]:focus:bg-destructive/20 data-[variant=destructive]:focus:text-destructive data-[variant=destructive]:*:[svg]:!text-destructive [&_svg:not([class*='text-'])]:text-muted-foreground relative flex cursor-default items-center gap-2 rounded-(--c-menubar-item-radius) px-(--c-menubar-item-px) py-1.5 text-(length:--c-menubar-item-text) leading-5 outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:ps-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${styles.root}`,
)

export const menubarCheckboxItemVariantsBase = cva(
  `focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pe-2 ps-7 text-(length:--c-menubar-item-text) leading-5 outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
)

export const menubarRadioItemVariantsBase = cva(
  `focus:bg-accent focus:text-accent-foreground relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pe-2 ps-7 text-(length:--c-menubar-item-text) leading-5 outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4`,
)

export const menubarLabelVariantsBase = cva(
  `px-(--c-menubar-item-px) py-1.5 text-(length:--c-menubar-item-text) leading-5 font-medium data-[inset]:ps-7 ${styles.root}`,
)

export const menubarSeparatorVariantsBase = cva('bg-border -mx-1 my-1 h-px')

export const menubarShortcutVariantsBase = cva(
  'text-muted-foreground ms-auto text-xs tracking-widest',
)

export const menubarSubTriggerVariantsBase = cva(
  `cursor-pointer focus:bg-accent focus:text-accent-foreground data-[open]:bg-accent data-[open]:text-accent-foreground flex cursor-default items-center rounded-(--c-menubar-item-radius) px-(--c-menubar-item-px) py-1.5 text-(length:--c-menubar-item-text) leading-5 outline-none select-none data-[inset]:ps-7 ${styles.root}`,
)

// ── Radix implementation ───────────────────────────────────────────────────

export const menubarVariantsRadix = cva(
  `flex h-10 items-center space-x-1 rounded-md border bg-background p-1 ${styles.root}`,
)

export const menubarTriggerVariantsRadix = cva([
  'flex cursor-pointer select-none items-center rounded-md px-3 py-1.5 text-(length:--c-menubar-item-text) leading-5 font-medium outline-hidden',
  'focus:bg-accent focus:text-accent-foreground',
  'data-[state=open]:bg-accent data-[state=open]:text-accent-foreground',
  '[&>svg]:pointer-events-none [&_svg:not([role=img]):not([class*=text-])]:opacity-60 [&_svg:not([class*=size-])]:size-4 [&>svg]:shrink-0',
  'data-[here=true]:bg-accent',
])

export const menubarSubTriggerVariantsRadix = cva([
  'flex cursor-pointer select-none items-center rounded-md px-2 py-1.5 text-(length:--c-menubar-item-text) leading-5 outline-hidden',
  'focus:bg-accent focus:text-accent-foreground',
  'data-[state=open]:bg-accent data-[state=open]:text-accent-foreground',
  '[&>svg]:pointer-events-none [&_svg:not([role=img]):not([class*=text-])]:opacity-60 [&_svg:not([class*=size-])]:size-4 [&>svg]:shrink-0',
  'data-[here=true]:bg-accent data-[here=true]:text-accent-foreground',
])

export const menubarSubContentVariantsRadix = cva(
  `${styles.root} space-y-0.5 overflow-hidden rounded-md border bg-popover p-2 text-popover-foreground data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`,
)

export const menubarContentVariantsRadix = cva(
  `${styles.root} space-y-0.5 z-50 min-w-[12rem] overflow-hidden rounded-md border border-border bg-popover p-2 text-popover-foreground shadow-md shadow-black/5 transition-shadow data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2`,
)

export const menubarItemVariantsRadix = cva([
  'relative flex cursor-default select-none items-center rounded-md px-2 py-1.5 text-(length:--c-menubar-item-text) leading-5 outline-hidden data-disabled:pointer-events-none data-disabled:opacity-50',
  'focus:bg-accent focus:text-accent-foreground',
  'data-[active=true]:bg-accent data-[active=true]:text-accent-foreground',
])

export const menubarCheckboxItemVariantsRadix = cva(
  'relative flex cursor-default select-none items-center rounded-md py-1.5 ps-8 pe-2 text-(length:--c-menubar-item-text) leading-5 outline-hidden focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50',
)

export const menubarRadioItemVariantsRadix = cva(
  'relative flex cursor-default select-none items-center rounded-md py-1.5 ps-8 pe-2 text-(length:--c-menubar-item-text) leading-5 outline-hidden focus:bg-accent focus:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50',
)

export const menubarLabelVariantsRadix = cva('px-2 py-1.5 text-(length:--c-menubar-item-text) leading-5 font-semibold')

export const menubarSeparatorVariantsRadix = cva('-mx-2 my-1.5 h-px bg-muted')

export const menubarShortcutVariantsRadix = cva(
  'ml-auto text-xs tracking-widest text-muted-foreground',
)
