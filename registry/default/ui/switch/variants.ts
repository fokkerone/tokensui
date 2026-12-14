import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./switch.module.css";

// Define classes for variants
// const switchVariants = cva(
//   `
//     focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[unchecked]:bg-input/80
//     aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
//     iborder border-transparent shadow-xs
//
//   `,
//   {
//     variants: {
//       size: {
//         sm: "h-4 w-6",
//         md: "h-5 w-8",
//         lg: "h-6 w-10",
//       },
//     },
//     defaultVariants: {
//       size: "md",
//     },
//   },
//);

const switchVariants = cva(
  `relative peer inline-flex shrink-0 cursor-pointer items-center rounded-full transition-all focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border in-data-[invalid=true]:border ${styles.root} ${local.switch}`,
  {
    variants: {
      shape: {
        pill: "rounded-full",
        square: "rounded-md",
      },
      size: {
        sm: local.switchSizeSm,
        md: local.switchSizeMd,
        lg: local.switchSizeLg,
        xl: local.switchSizeXl,
      },
      permanent: {
        true: local.switchPermanentTrue,
        false: local.switchPermanentFalse,
      },
    },
    defaultVariants: {
      shape: "pill",
      permanent: false,
      size: "md",
    },
  },
);

const switchThumbVariants = cva(
  `pointer-events-none block w-1/2 h-[calc(100%-4px)] shadow-lg ring-0 transition-transform start-0 data-unchecked:translate-x-0.5 data-checked:translate-x-[calc(100%-2px)] rtl:data-unchecked:-translate-x-0.5 rtl:data-checked:-translate-x-[calc(100%-2px)] ${styles.root} ${local.thumb}`,
  {
    variants: {
      shape: {
        pill: "rounded-full",
        square: "rounded-md",
      },
      size: {
        xs: "",
        sm: "",
        md: "",
        lg: "",
        xl: "",
      },
    },
    compoundVariants: [
      {
        shape: "square",
        size: "xs",
        className: "rounded-sm",
      },
    ],
    defaultVariants: {
      shape: "pill",
      size: "md",
    },
  },
);

export { switchVariants, switchThumbVariants };
