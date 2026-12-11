import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

const separatorVariants = cva(`shrink-0 ${styles.root}`, {
  variants: {
    orientation: {
      horizontal: "h-(--c-separator-thickness-md) w-full",
      vertical: "h-full w-(--c-separator-thickness-md)",
    },

    size: {
      md: "",
      lg: "",
      xl: "",
    },

    color: {
      default: "bg-border",
      muted: "bg-muted",
      primary: "bg-primary",
      secondary: "bg-secondary",
      success: "bg-success",
      warning: "bg-warning",
      info: "bg-info",
      destructive: "bg-destructive",
    },
  },

  compoundVariants: [
    {
      orientation: "horizontal",
      size: "lg",
      className: "h-(--c-separator-thickness-lg)",
    },

    {
      orientation: "horizontal",
      size: "xl",
      className: `h-(--c-separator-thickness-xl)
          bg-[repeating-linear-gradient(40deg,var(--background)_0px,var(--background)_2px,transparent_2px,transparent_4px)]
          fffdark:bg-[linear-gradient(to_bottom_right,var(--background)_1px,transparent_1px),linear-gradient(to_bottom,var(--background)_1px,transparent_1px)]`,
    },
  ],
  defaultVariants: {
    orientation: "horizontal",
    size: "xl",
    color: "default",
  },
});

export { separatorVariants };
