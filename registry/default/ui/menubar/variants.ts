import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './menubar.module.css'

/**
 * Menubar variants — Tier 3
 * Token vars come from ./tokens.module.css.
 *
 * Base UI uses data-[popup-open] / data-[open]; Radix uses data-[state=open].
 * The two implementations have divergent spacing, so they get separate cvas.
 */

// ── Base UI implementation ─────────────────────────────────────────────────

export const menubarVariantsBase = cva(
  `flex items-center gap-1 rounded-md border p-1 shadow-xs ${styles.root} ${local.variantsBase}`,
)

export const menubarTriggerVariantsBase = cva(
  `cursor-pointer flex items-center leading-5 font-medium outline-hidden select-none ${styles.root} ${local.triggerVariantsBase}`,
)

export const menubarPopupVariantsBase = cva(
  `${styles.root} data-[open]:animate-in data-[closed]:animate-out data-[closed]:fade-out-0 data-[open]:fade-in-0 data-[closed]:zoom-out-95 data-[open]:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 z-50 min-w-[12rem] origin-(--transform-origin) overflow-hidden rounded-md border p-1 shadow-md ${local.popupVariantsBase}`,
)

export const menubarItemVariantsBase = cva(
  `relative flex cursor-default items-center gap-2 py-1.5 leading-5 outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:ps-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${styles.root} ${local.itemVariantsBase}`,
)

export const menubarCheckboxItemVariantsBase = cva(
  `relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pe-2 ps-7 leading-5 outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${styles.root} ${local.checkboxItemVariantsBase}`,
)

export const menubarRadioItemVariantsBase = cva(
  `relative flex cursor-default items-center gap-2 rounded-xs py-1.5 pe-2 ps-7 leading-5 outline-hidden select-none data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${styles.root} ${local.radioItemVariantsBase}`,
)

export const menubarLabelVariantsBase = cva(
  `py-1.5 leading-5 font-medium data-[inset]:ps-7 ${styles.root} ${local.labelVariantsBase}`,
)

export const menubarSeparatorVariantsBase = cva(`-mx-1 my-1 h-px ${styles.root} ${local.separatorVariantsBase}`)

export const menubarShortcutVariantsBase = cva(
  `ms-auto text-xs tracking-widest ${styles.root} ${local.shortcutVariantsBase}`,
)

export const menubarSubTriggerVariantsBase = cva(
  `flex cursor-default items-center py-1.5 leading-5 outline-none select-none data-[inset]:ps-7 ${styles.root} ${local.subTriggerVariantsBase}`,
)

