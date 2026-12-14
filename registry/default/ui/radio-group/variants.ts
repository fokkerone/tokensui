import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./radio-group.module.css";

const radioGroupVariants = cva(`grid w-full ${styles.root} ${local.radioGroup}`, {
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
  `group/radio-group-item peer relative flex aspect-square shrink-0 outline-none after:absolute after:-inset-x-3 after:-inset-y-2 disabled:cursor-not-allowed disabled:opacity-50 ${styles.root} ${local.radioItem}`,
  {
    variants: {
      size: {
        sm: local.radioItemSizeSm,
        md: local.radioItemSizeMd,
        lg: local.radioItemSizeLg,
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
