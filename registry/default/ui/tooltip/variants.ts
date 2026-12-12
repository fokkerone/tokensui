import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

/**
 * Tooltip variants — Tier 3
 * Token vars come from ./tokens.module.css (generated from tokens/components/tooltip.json).
 */

export const TooltipVariants = cva(
  `z-55 animate-in fade-in-0 zoom-in-95 data-closed:animate-out data-[closed]:fade-out-0
   data-closed:zoom-out-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2
   data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 w-fit
   max-w-(--c-tooltip-max-width) rounded-(--c-tooltip-radius)
   px-(--c-tooltip-px) py-(--c-tooltip-py) text-(length:--c-tooltip-text) leading-5 text-balance ${styles.root}`,
  {
    variants: {
      variant: {
        default: "bg-(--c-tooltip-bg) text-(--c-tooltip-text-color) shadow-md",
        light: "border border-border bg-background text-foreground shadow-md",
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
      default: "fill-(--c-tooltip-bg) p-24",
      light: "fill-background",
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
      light: "stroke-background stroke-border",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});
