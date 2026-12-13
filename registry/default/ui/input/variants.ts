import { cva } from "class-variance-authority";
import styles from "./input.module.css";
import tokenStyles from "./tokens.module.css";


const inputVariants = cva(
  `flex w-full border-solid border transition-[color,box-shadow] focus-visible:outline-none disabled:cursor-not-allowed [[readonly]]:cursor-not-allowed file:h-full [[type=file]]:py-0 file:border-solid file:bg-transparent file:font-medium file:not-italic file:p-0 file:border-0 file:border-e ${tokenStyles.root} ${styles.input} ${styles.input}`,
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
  `flex items-center shrink-0 justify-center border ${tokenStyles.root} ${styles.addon} ${styles.addon}`,
  {
    variants: {
      inputSize: {
        sm: `${styles.addonSm} ${styles.addonInputSizeSm}`,
        md: `${styles.addonMd} ${styles.addonInputSizeMd}`,
        lg: `${styles.addonLg} ${styles.addonInputSizeLg}`,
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
  `flex items-center has-[:focus-visible]:outline-none [&_[data-slot=datefield]]:grow [&_[data-slot=input]]:data-focus-within:ring-transparent [&_[data-slot=input]]:data-focus-within:ring-0 [&_[data-slot=input]]:data-focus-within:border-0 [&_[data-slot=input]]:flex [&_[data-slot=input]]:w-full [&_[data-slot=input]]:outline-none [&_[data-slot=input]]:transition-colors [&_[data-slot=input]]:border-0 [&_[data-slot=input]]:bg-transparent [&_[data-slot=input]]:p-0 [&_[data-slot=input]]:shadow-none [&_[data-slot=input]]:focus-visible:ring-0 [&_[data-slot=input]]:h-auto [&_[data-slot=input]]:disabled:cursor-not-allowed ${styles.wrapper}`,
  {
    variants: {
      inputSize: {
        sm: styles.wrapperInputSizeSm,
        md: styles.wrapperInputSizeMd,
        lg: styles.wrapperInputSizeLg,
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
