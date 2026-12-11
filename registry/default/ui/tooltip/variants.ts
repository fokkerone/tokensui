import { cva } from "class-variance-authority";
import { tokens } from "@/lib/utils";
import styles from "./tokens.module.css";
//import {  } from "./tokens";

/**
 *  variants — uses the CSS-var token pattern.
 *
 * How it works:
 *  1. `variant` sets colour slot vars: --badge-bg, --badge-text
 *  2. `appearance` consumes those slots: bg-(--badge-bg), text-(--badge-text)
 *  3. `size` applies sizing vars from :root (compiled from tokens/components/badge.json):
 *     h-(--badge-height-sm), px-(--badge-px-sm), etc.
 *  4. Themes can override --badge-* or --brand-primary in .theme-X { }
 *     without touching this file.
 */

// const tooltipVariants = cva(
//   "
//   {
//     variants: {
//       variant: {
//         default:
//           "dark:border dark:border-border bg-zinc-950 text-white dark:bg-zinc-300 dark:text-black shadow-md shadow-black/5",
//         light:
//           "border border-border bg-background text-foreground shadow-md shadow-black/5",
//       },
//     },
//     defaultVariants: {
//       variant: "default",
//     },
//   },
// );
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
