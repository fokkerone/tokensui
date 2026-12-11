import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

/**
 * Combobox variants — Tier 3
 * Token vars come from ./tokens.module.css (see ./tokens.ts for the var name map).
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
  "bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/10 *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:border-input/30 overflow-hidden rounded-(--c-combobox-radius) shadow-md ring-1 duration-100 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:shadow-none data-[side=inline-start]:slide-in-from-right-2 data-[side=inline-end]:slide-in-from-left-2 group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) data-[chips=true]:min-w-(--anchor-width) " + styles.root,
);

export const comboboxContentVariantsRadix = cva(
  "bg-popover text-popover-foreground data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0 data-closed:zoom-out-95 data-open:zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 ring-foreground/10 *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:border-input/30 data-[side=inline-start]:slide-in-from-right-2 data-[side=inline-end]:slide-in-from-left-2 cn-menu-target group/combobox-content relative max-h-(--available-height) w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-(--c-combobox-radius) shadow-md ring-1 duration-100 data-[chips=true]:min-w-(--anchor-width) *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:shadow-none " + styles.root,
);

export const comboboxListVariants = cva(
  "no-scrollbar max-h-[min(calc(--spacing(72)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 p-1 data-empty:p-0 overflow-y-auto overscroll-contain",
);

export const comboboxItemVariants = cva(
  "data-highlighted:bg-accent data-highlighted:text-accent-foreground not-data-[variant=destructive]:data-highlighted:**:text-accent-foreground gap-(--c-combobox-item-gap) rounded-(--c-combobox-item-radius) py-(--c-combobox-item-py) pr-8 pl-1.5 text-(length:--c-combobox-item-text) leading-5 [&_svg:not([class*='size-'])]:size-4 relative flex w-full cursor-default items-center outline-hidden select-none data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
);

export const comboboxLabelVariants = cva(
  "text-muted-foreground px-2 py-1.5 text-xs",
);

export const comboboxEmptyVariants = cva(
  "text-muted-foreground hidden w-full justify-center py-2 text-center text-sm group-data-empty/combobox-content:flex",
);

export const comboboxSeparatorVariants = cva("bg-border -mx-1 my-1 h-px");

export const comboboxChipsVariants = cva(
  "dark:bg-input/30 border-input focus-within:border-ring focus-within:ring-ring/50 has-aria-invalid:ring-destructive/20 dark:has-aria-invalid:ring-destructive/40 has-aria-invalid:border-destructive dark:has-aria-invalid:border-destructive/50 flex min-h-(--c-combobox-chips-min-height) flex-wrap items-center gap-(--c-combobox-chips-gap) rounded-(--c-combobox-radius) border bg-transparent bg-clip-padding px-(--c-combobox-chips-px) py-(--c-combobox-chips-py) text-sm transition-colors focus-within:ring-3 has-aria-invalid:ring-3 has-data-[slot=combobox-chip]:px-1 " + styles.root,
);

export const comboboxChipVariants = cva(
  "bg-muted text-foreground flex h-(--c-combobox-chip-height) w-fit items-center justify-center gap-1 rounded-(--c-combobox-chip-radius) px-(--c-combobox-chip-px) text-(length:--c-combobox-chip-text) leading-4 font-medium whitespace-nowrap has-data-[slot=combobox-chip-remove]:pr-0 has-disabled:pointer-events-none has-disabled:cursor-not-allowed has-disabled:opacity-50",
);

export const comboboxChipsInputVariants = cva("min-w-16 flex-1 outline-none");
