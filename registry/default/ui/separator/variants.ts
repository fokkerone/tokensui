import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./separator.module.css";

const separatorVariants = cva(`shrink-0 ${styles.root}`, {
  variants: {
    orientation: {
      horizontal: `w-full ${local.separatorOrientationHorizontal}`,
      vertical: `h-full ${local.separatorOrientationVertical}`,
    },

    size: {
      md: "",
      lg: "",
      xl: "",
    },

    color: {
      default: local.separatorColorDefault,
      muted: local.separatorColorMuted,
      primary: local.separatorColorPrimary,
      secondary: local.separatorColorSecondary,
      success: local.separatorColorSuccess,
      warning: local.separatorColorWarning,
      info: local.separatorColorInfo,
      destructive: local.separatorColorDestructive,
    },
  },

  compoundVariants: [
    {
      orientation: "horizontal",
      size: "lg",
      className: local.separatorCompound,
    },

    {
      orientation: "horizontal",
      size: "xl",
      className: `bg-[repeating-linear-gradient(40deg,var(--background)_0px,var(--background)_2px,transparent_2px,transparent_4px)] fffdark:bg-[linear-gradient(to_bottom_right,var(--background)_1px,transparent_1px),linear-gradient(to_bottom,var(--background)_1px,transparent_1px)] ${local.separatorCompound2}`,
    },
  ],
  defaultVariants: {
    orientation: "horizontal",
    size: "xl",
    color: "default",
  },
});

export { separatorVariants };
