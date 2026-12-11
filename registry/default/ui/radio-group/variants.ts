import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

const radioGroupVariants = cva(`grid w-full gap-(--c-radio-gap) ${styles.root}`, {
  variants: {
    variant: {
      primary: "",
      mono: "",
    },
    size: {
      sm: "",
      md: "",
      lg: "",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

const radioItemVariants = cva(
  `group/radio-group-item peer relative flex aspect-square shrink-0 rounded-(--c-radio-radius) border-(length:--c-radio-border-width) border-input outline-none after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 aria-invalid:aria-checked:border-primary dark:bg-input/30 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground dark:data-[state=checked]:bg-primary ${styles.root}`,
  {
    variants: {
      size: {
        sm: "size-(--c-radio-size-sm) [&_[data-slot=radio-group-indicator]>span]:size-(--c-radio-icon-size-sm)",
        md: "size-(--c-radio-size-md) [&_[data-slot=radio-group-indicator]>span]:size-(--c-radio-icon-size-md)",
        lg: "size-(--c-radio-size-lg) [&_[data-slot=radio-group-indicator]>span]:size-(--c-radio-icon-size-lg)",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

const radioGroupItemIndicatorVariants = cva(
  "flex size-4 items-center justify-center",
);

export {
  radioGroupVariants,
  radioItemVariants,
  radioGroupItemIndicatorVariants,
};
