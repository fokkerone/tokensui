import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./tooltip.module.css";

/**
 * Tooltip variants — Tier 3
 * Token vars come from ./tokens.module.css (generated from tokens/components/tooltip.json).
 */

export const TooltipVariants = cva(
  `z-55 animate-in fade-in-0 zoom-in-95 data-closed:animate-out data-[closed]:fade-out-0 data-closed:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 w-fit leading-5 text-balance ${styles.root} ${local.tooltip}`,
  {
    variants: {
      variant: {
        default: `shadow-md ${local.tooltipDefault}`,
        light: `border shadow-md ${local.tooltipLight}`,
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export const tooltipArrowBackgroundVariants = cva("", {
  variants: {
    variant: {
      default: `p-24 ${local.arrowBackgroundDefault}`,
      light: `${styles.root} ${local.arrowBackgroundLight}`,
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export const tooltipArrowStrokeVariants = cva("", {
  variants: {
    variant: {
      default: "",
      light: `${styles.root} ${local.arrowStrokeLight}`,
    },
  },
  defaultVariants: {
    variant: "default",
  },
});
