import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

const labelVariants = cva(
  `text-(length:--c-label-text) leading-none text-foreground peer-disabled:cursor-not-allowed peer-disabled:opacity-50 ${styles.root}`,
  {
    variants: {
      variant: {
        primary: "font-medium",
        secondary: "font-normal",
      },
    },
    defaultVariants: {
      variant: "primary",
    },
  },
);

export { labelVariants };
