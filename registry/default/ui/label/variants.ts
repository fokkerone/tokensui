import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./label.module.css";

const labelVariants = cva(
  `leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-50 ${styles.root} ${local.label}`,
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
