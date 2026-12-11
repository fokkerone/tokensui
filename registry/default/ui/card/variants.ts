import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

/**
 * Card variants — Tier 3
 * Token vars come from ./tokens.css (see ./tokens.ts for the var name map).
 */

// ── Base UI implementation (size = default | sm, via data-[size]) ──────────

export const cardVariantsBase = cva(
  `ring-foreground/10 bg-card text-card-foreground overflow-hidden rounded-(--c-card-radius) py-(--c-card-py-default) text-sm ring-1 has-data-[slot=card-footer]:pb-0 has-[>img:first-child]:pt-0 data-[size=sm]:gap-(--c-card-gap-sm) data-[size=sm]:py-(--c-card-py-sm) data-[size=sm]:has-data-[slot=card-footer]:pb-0 *:[img:first-child]:rounded-t-xl *:[img:last-child]:rounded-b-xl group/card flex flex-col gap-(--c-card-gap-default) ${styles.root}`,
);

export const cardHeaderVariantsBase = cva(
  `gap-1 rounded-t-xl px-(--c-card-px-default) group-data-[size=sm]/card:px-(--c-card-px-sm) [.border-b]:pb-4 group-data-[size=sm]/card:[.border-b]:pb-3 group/card-header @container/card-header grid auto-rows-min items-start has-data-[slot=card-action]:grid-cols-[1fr_auto] has-data-[slot=card-description]:grid-rows-[auto_auto] ${styles.root}`,
);

export const cardContentVariantsBase = cva(
  `px-(--c-card-px-default) group-data-[size=sm]/card:px-(--c-card-px-sm) ${styles.root}`,
);

export const cardFooterVariantsBase = cva(
  "bg-muted/50 rounded-b-xl border-t p-4 group-data-[size=sm]/card:p-3 flex items-center",
);

// ── Radix implementation (variant = default | accent) ──────────────────────

export const cardVariantsRadix = cva(
  `flex flex-col items-stretch text-card-foreground rounded-(--c-card-radius) ${styles.root}`,
  {
    variants: {
      variant: {
        default: "bg-card border border-border shadow-xs black/5",
        accent: "bg-muted shadow-xs p-1",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const cardHeaderVariantsRadix = cva(
  "flex items-center justify-between flex-wrap px-5 min-h-14 gap-2.5",
  {
    variants: {
      variant: {
        default: "border-b border-border",
        accent: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const cardContentVariantsRadix = cva("grow p-5", {
  variants: {
    variant: {
      default: "",
      accent: "bg-card rounded-t-xl [&:last-child]:rounded-b-xl",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const cardTableVariantsRadix = cva(`grid grow ${styles.root}`, {
  variants: {
    variant: {
      default: "",
      accent: "bg-card rounded-(--c-card-radius)",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const cardFooterVariantsRadix = cva("flex items-center px-5 min-h-14", {
  variants: {
    variant: {
      default: "border-t border-border",
      accent: "bg-card rounded-b-xl mt-[2px]",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});
