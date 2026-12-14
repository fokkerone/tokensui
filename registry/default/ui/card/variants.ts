import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./card.module.css";

/**
 * Card variants — Tier 3
 * Token vars come from ./tokens.module.css (generated from tokens/components/card.json).
 */

export const cardVariants = cva(
  `flex flex-col items-stretch ${styles.root} ${local.card}`,
  {
    variants: {
      variant: {
        default:
          `border ${local.cardDefault}`,
        accent: local.cardAccent,
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const cardHeaderVariants = cva(
  `flex items-center justify-between flex-wrap ${styles.root} ${local.header}`,
  {
    variants: {
      variant: {
        default: `border-b ${local.headerDefault}`,
        accent: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const cardHeadingVariants = cva(`${styles.root} ${local.heading}`);

export const cardToolbarVariants = cva(
  `flex items-center ${styles.root} ${local.toolbar}`,
);

export const cardContentVariants = cva(`grow ${styles.root} ${local.content}`, {
  variants: {
    variant: {
      default: "",
      accent:
        local.contentAccent,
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
      accent: local.tableAccent,
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const cardFooterVariants = cva(
  `flex items-center ${styles.root} ${local.footer}`,
  {
    variants: {
      variant: {
        default: `border-t ${local.footerDefault}`,
        accent: local.footerAccent,
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const cardTitleVariants = cva(
  `${styles.root} ${local.title}`,
);

export const cardDescriptionVariants = cva(
  `${styles.root} ${local.description}`,
);
