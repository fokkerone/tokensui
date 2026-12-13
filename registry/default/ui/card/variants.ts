import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

/**
 * Card variants — Tier 3
 * Token vars come from ./tokens.module.css (generated from tokens/components/card.json).
 */

export const cardVariants = cva(
  `flex flex-col items-stretch text-(color:--c-card-fg) rounded-(--c-card-radius) ${styles.root}`,
  {
    variants: {
      variant: {
        default:
          "bg-(--c-card-bg) border border-(--c-card-border) shadow-(--c-card-shadow)",
        accent: "bg-(--c-card-accent-bg) shadow-(--c-card-shadow) p-(--c-card-accent-p)",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const cardHeaderVariants = cva(
  `flex items-center justify-between flex-wrap px-(--c-card-header-px) min-h-(--c-card-header-min-height) gap-(--c-card-header-gap) ${styles.root}`,
  {
    variants: {
      variant: {
        default: "border-b border-(--c-card-header-border)",
        accent: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const cardHeadingVariants = cva(`space-y-(--c-card-heading-gap) ${styles.root}`);

export const cardToolbarVariants = cva(
  `flex items-center gap-(--c-card-toolbar-gap) ${styles.root}`,
);

export const cardContentVariants = cva(`grow p-(--c-card-content-p) ${styles.root}`, {
  variants: {
    variant: {
      default: "",
      accent:
        "bg-(--c-card-bg) rounded-t-(--c-card-radius) [&:last-child]:rounded-b-(--c-card-radius)",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const cardTableVariants = cva(`grid grow ${styles.root}`, {
  variants: {
    variant: {
      default: "",
      accent: "bg-(--c-card-bg) rounded-(--c-card-radius)",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const cardFooterVariants = cva(
  `flex items-center px-(--c-card-footer-px) min-h-(--c-card-footer-min-height) ${styles.root}`,
  {
    variants: {
      variant: {
        default: "border-t border-(--c-card-footer-border)",
        accent: "bg-(--c-card-bg) rounded-b-(--c-card-radius) mt-(--c-card-accent-gap)",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const cardTitleVariants = cva(
  `text-(length:--c-card-title-size) font-(weight:--c-card-title-weight) text-(color:--c-card-title-fg) leading-(--c-card-title-leading) tracking-(--c-card-title-tracking) ${styles.root}`,
);

export const cardDescriptionVariants = cva(
  `text-(length:--c-card-description-size) leading-(--c-card-description-leading) text-(color:--c-card-description-fg) ${styles.root}`,
);
