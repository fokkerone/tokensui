import { cva } from "class-variance-authority";

const separatorVariants = cva(`shrink-0`, {
  variants: {
    orientation: {
      horizontal: "h-px w-full",
      vertical: "h-full w-px",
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
      className: "h-1",
    },

    {
      orientation: "horizontal",
      size: "xl",
      className: `h-2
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
