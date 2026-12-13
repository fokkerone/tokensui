import { cva } from "class-variance-authority";
import styles from "./input.module.css";
import tokenStyles from "./tokens.module.css";


const inputVariants = cva(
  `flex w-full border-solid border transition-[color,box-shadow]
  focus-visible:ring-(--c-input-ring) focus-visible:border-(--c-input-border-focus) focus-visible:outline-none focus-visible:ring-(length:--c-input-ring-width)
  disabled:cursor-not-allowed disabled:opacity-(--c-input-opacity-disabled)
  [[readonly]]:cursor-not-allowed
  file:h-full [[type=file]]:py-0 file:border-solid file:border-(--c-input-file-border) file:bg-transparent
  file:font-medium file:not-italic file:text-(--c-input-file-fg) file:p-0 file:border-0 file:border-e
  aria-invalid:border-(--c-input-border-invalid) aria-invalid:ring-(--c-input-ring-invalid) ${tokenStyles.root} ${styles.input}`,
  {
    variants: {
      inputSize: {
        sm: styles.sm,
        md: styles.md,
        lg: styles.lg,
      },
    },
    defaultVariants: {
      inputSize: "md",
    },
  },
);

const inputAddonVariants = cva(
  `flex items-center shrink-0 justify-center
  border [&_svg]:text-(--c-input-addon-icon-fg) ${tokenStyles.root} ${styles.addon}`,
  {
    variants: {
      inputSize: {
        sm: `${styles.addonSm} [&_svg:not([class*=size-])]:size-(--c-input-addon-icon-size-sm)`,
        md: `${styles.addonMd} [&_svg:not([class*=size-])]:size-(--c-input-addon-icon-size-md)`,
        lg: `${styles.addonLg} [&_svg:not([class*=size-])]:size-(--c-input-addon-icon-size-lg)`,
      },
      mode: {
        default: "",
        icon: "px-0 justify-center",
      },
    },
    defaultVariants: {
      inputSize: "md",
      mode: "default",
    },
  },
);

const inputGroupVariants = cva(
  `flex
  items-stretch
  [&_[data-slot=input]]:grow
  [&_[data-slot=input-addon]:has(+[data-slot=input])]:rounded-e-none
  [&_[data-slot=input-addon]:has(+[data-slot=input])]:border-e-0
  [&_[data-slot=input-addon]:has(+[data-slot=datefield])]:rounded-e-none
  [&_[data-slot=input-addon]:has(+[data-slot=datefield])]:border-e-0
  [&_[data-slot=input]+[data-slot=input-addon]]:rounded-s-none
  [&_[data-slot=input]+[data-slot=input-addon]]:border-s-0
  [&_[data-slot=input-addon]:has(+[data-slot=button])]:rounded-e-none
  [&_[data-slot=input]+[data-slot=button]]:rounded-s-none
  [&_[data-slot=button]+[data-slot=input]]:rounded-s-none
  [&_[data-slot=input-addon]+[data-slot=input]]:rounded-s-none
  [&_[data-slot=input-addon]+[data-slot=datefield]]:[&_[data-slot=input]]:rounded-s-none
  [&_[data-slot=input]:has(+[data-slot=button])]:rounded-e-none
  [&_[data-slot=input]:has(+[data-slot=input-addon])]:rounded-e-none
  [&_[data-slot=datefield]]:grow
  [&_[data-slot=datefield]+[data-slot=input-addon]]:rounded-s-none
  [&_[data-slot=datefield]+[data-slot=input-addon]]:border-s-0
  [&_[data-slot=datefield]:has(~[data-slot=input-addon])]:[&_[data-slot=input]]:rounded-e-none
  [&_[data-slot=datefield]~[data-slot=input-addon]]:rounded-s-none`,
  {
    variants: {},
    defaultVariants: {},
  },
);

const inputWrapperVariants = cva(
  `flex items-center
  has-[:focus-visible]:ring-(--c-input-ring)
  has-[:focus-visible]:border-(--c-input-border-focus)
  has-[:focus-visible]:outline-none
  has-[:focus-visible]:ring-(length:--c-input-ring-width)
  [&_[data-slot=datefield]]:grow
  [&_[data-slot=input]]:data-focus-within:ring-transparent
  [&_[data-slot=input]]:data-focus-within:ring-0
  [&_[data-slot=input]]:data-focus-within:border-0
  [&_[data-slot=input]]:flex
  [&_[data-slot=input]]:w-full
  [&_[data-slot=input]]:outline-none
  [&_[data-slot=input]]:transition-colors
  [&_[data-slot=input]]:text-(--c-input-fg)
  [&_[data-slot=input]]:placeholder:text-(--c-input-placeholder)
  [&_[data-slot=input]]:border-0
  [&_[data-slot=input]]:bg-transparent
  [&_[data-slot=input]]:p-0
  [&_[data-slot=input]]:shadow-none
  [&_[data-slot=input]]:focus-visible:ring-0
  [&_[data-slot=input]]:h-auto
  [&_[data-slot=input]]:disabled:cursor-not-allowed
  [&_[data-slot=input]]:disabled:opacity-(--c-input-wrapper-opacity-disabled)
  [&_svg]:text-(--c-input-wrapper-icon-fg)
  has-[[aria-invalid=true]]:border-(--c-input-border-invalid)
  has-[[aria-invalid=true]]:ring-(--c-input-ring-invalid)`,
  {
    variants: {
      inputSize: {
        sm: "gap-(--c-input-wrapper-gap-sm) [&_svg:not([class*=size-])]:size-(--c-input-wrapper-icon-size-sm)",
        md: "gap-(--c-input-wrapper-gap-md) [&_svg:not([class*=size-])]:size-(--c-input-wrapper-icon-size-md)",
        lg: "gap-(--c-input-wrapper-gap-lg) [&_svg:not([class*=size-])]:size-(--c-input-wrapper-icon-size-lg)",
      },
    },
    defaultVariants: {
      inputSize: "md",
    },
  },
);

export {
  inputVariants,
  inputAddonVariants,
  inputGroupVariants,
  inputWrapperVariants,
};
