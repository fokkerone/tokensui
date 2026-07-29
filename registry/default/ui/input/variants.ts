import { cva } from "class-variance-authority";
import { tokens } from "@/lib/utils";
import { inputSizes } from "./tokens";
import styles from "./tokens.module.css";

const inputVariants = cva(
  `flex w-full bg-background border border-input shadow-xs shadow-black/5 transition-[color,box-shadow]
  text-foreground placeholder:text-muted-foreground/80
  focus-visible:ring-ring/30 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px]
  disabled:cursor-not-allowed disabled:opacity-60
  [[readonly]]:bg-muted/80 [[readonly]]:cursor-not-allowed
  file:h-full [[type=file]]:py-0 file:border-solid file:border-input file:bg-transparent
  file:font-medium file:not-italic file:text-foreground file:p-0 file:border-0 file:border-e
  aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10
  dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20 ${styles.root}`,
  {
    variants: {
      size: {
        sm: tokens(inputSizes, "sm"),
        md: tokens(inputSizes, "md"),
        lg: tokens(inputSizes, "lg"),
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

const inputAddonVariants = cva(
  `flex items-center shrink-0 justify-center
  bg-muted border
  text-muted-foreground [&_svg]:text-muted-foreground/90 ${styles.root}`,
  {
    variants: {
      variant: {
        sm: "h-(--input-height-sm) rounded-(--input-radius) min-w-7  px-(--input-px-sm) text-(length:--input-text-sm) [&_svg:not([class*=size-])]:size-3.5",
        md: "h-(--input-height-md) rounded-(--input-radius) min-w-9  px-(--input-px-md) text-(length:--input-text-md) [&_svg:not([class*=size-])]:size-4.5",
        lg: "h-(--input-height-lg) rounded-(--input-radius) min-w-10 px-(--input-px-lg) text-(length:--input-text-lg) [&_svg:not([class*=size-])]:size-4.5",
      },
      mode: {
        default: "",
        icon: "px-0 justify-center",
      },
    },
    defaultVariants: {
      variant: "md",
      mode: "default",
    },
  },
);

const inputGroupVariants = cva(
  `flex items-stretch
  [&_[data-slot=input]]:grow
  [&_[data-slot=input-addon]:has(+[data-slot=input])]:rounded-e-none [&_[data-slot=input-addon]:has(+[data-slot=input])]:border-e-0
  [&_[data-slot=input-addon]:has(+[data-slot=datefield])]:rounded-e-none [&_[data-slot=input-addon]:has(+[data-slot=datefield])]:border-e-0
  [&_[data-slot=input]+[data-slot=input-addon]]:rounded-s-none [&_[data-slot=input]+[data-slot=input-addon]]:border-s-0
  [&_[data-slot=input-addon]:has(+[data-slot=button])]:rounded-e-none
  [&_[data-slot=input]+[data-slot=button]]:rounded-s-none
  [&_[data-slot=button]+[data-slot=input]]:rounded-s-none
  [&_[data-slot=input-addon]+[data-slot=input]]:rounded-s-none
  [&_[data-slot=input-addon]+[data-slot=datefield]]:[&_[data-slot=input]]:rounded-s-none
  [&_[data-slot=datefield]:has(+[data-slot=input-addon])]:[&_[data-slot=input]]:rounded-e-none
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
  `flex items-center gap-1.5
  has-[:focus-visible]:ring-ring/30
  has-[:focus-visible]:border-ring
  has-[:focus-visible]:outline-none
  has-[:focus-visible]:ring-[3px]
  [&_[data-slot=datefield]]:grow
  [&_[data-slot=input]]:data-focus-within:ring-transparent
  [&_[data-slot=input]]:data-focus-within:ring-0
  [&_[data-slot=input]]:data-focus-within:border-0
  [&_[data-slot=input]]:flex
  [&_[data-slot=input]]:w-full
  [&_[data-slot=input]]:outline-none
  [&_[data-slot=input]]:transition-colors
  [&_[data-slot=input]]:text-foreground
  [&_[data-slot=input]]:placeholder:text-muted-foreground
  [&_[data-slot=input]]:border-0
  [&_[data-slot=input]]:bg-transparent
  [&_[data-slot=input]]:p-0
  [&_[data-slot=input]]:shadow-none
  [&_[data-slot=input]]:focus-visible:ring-0
  [&_[data-slot=input]]:h-auto
  [&_[data-slot=input]]:disabled:cursor-not-allowed
  [&_[data-slot=input]]:disabled:opacity-50
  [&_svg]:text-muted-foreground
  [&_svg]:shrink-0
  has-[[aria-invalid=true]]:border-destructive/60
  has-[[aria-invalid=true]]:ring-destructive/10
  dark:has-[[aria-invalid=true]]:border-destructive
  dark:has-[[aria-invalid=true]]:ring-destructive/20`,
  {
    variants: {
      variant: {
        sm: "gap-1.25 [&_svg:not([class*=size-])]:size-3.5",
        md: "gap-1.5 [&_svg:not([class*=size-])]:size-4",
        lg: "gap-1.5 [&_svg:not([class*=size-])]:size-4",
      },
    },
    defaultVariants: {
      variant: "md",
    },
  },
);

export {
  inputVariants,
  inputAddonVariants,
  inputGroupVariants,
  inputWrapperVariants,
};
