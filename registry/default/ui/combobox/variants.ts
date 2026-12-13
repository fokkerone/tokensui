import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./combobox.module.css";

/**
 * Combobox variants — Tier 3
 * Token vars come from ./tokens.module.css.
 *
 * Both implementations are built on @base-ui/react and share the same
 * data-attributes, so the sub-parts share cva definitions. Only the content
 * popup diverges (the radix build adds `cn-menu-target`), so it gets a
 * Base/Radix split.
 *
 * --combobox-radius resolves to the same value as the previous hardcoded
 * `rounded-lg`, so tokenizing it preserves the current visual output.
 */

export const comboboxTriggerVariants = cva(
  "[&_svg:not([class*='size-'])]:size-4",
);

export const comboboxContentVariantsBase = cva(
  `data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 overflow-hidden duration-100 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:shadow-none data-[side=inline-start]:slide-in-from-right-2 data-[side=inline-end]:slide-in-from-left-2 group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) data-[chips=true]:min-w-(--anchor-width) ${local.contentVariantsBase} ` + styles.root,
);

export const comboboxListVariants = cva(
  "no-scrollbar max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 p-1 data-empty:p-0 overflow-y-auto overscroll-contain",
);

export const comboboxItemVariants = cva(
  `pr-8 pl-1.5 leading-5 [&_svg:not([class*='size-'])]:size-4 relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 ${local.item} ` + styles.root,
);

export const comboboxLabelVariants = cva(
  `px-2 py-1.5 text-xs ${styles.root} ${local.label}`,
);

export const comboboxEmptyVariants = cva(
  `hidden w-full justify-center py-2 text-center text-sm group-data-empty/combobox-content:flex ${styles.root} ${local.empty}`,
);

export const comboboxSeparatorVariants = cva(`-mx-1 my-1 h-px ${styles.root} ${local.separator}`);

export const comboboxChipsVariants = cva(
  `flex flex-wrap items-center border bg-clip-padding text-sm transition-colors has-data-[slot=combobox-chip]:px-1 ${local.chips} ` + styles.root,
);

export const comboboxChipVariants = cva(
  `flex w-fit items-center justify-center gap-1 leading-4 font-medium whitespace-nowrap has-data-[slot=combobox-chip-remove]:pr-0 has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50 ${local.chip} ` + styles.root,
);

export const comboboxChipsInputVariants = cva("min-w-16 flex-1 outline-none");
