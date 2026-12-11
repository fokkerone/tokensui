import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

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
  `
    relative peer inline-flex shrink-0 cursor-pointer items-center rounded-full transition-all 
    focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background 
    disabled:cursor-not-allowed disabled:opacity-50 data-[state=unchecked]:bg-input data-[unchecked]:bg-input
    aria-invalid:border aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
    in-data-[invalid=true]:border in-data-[invalid=true]:border-destructive/60 in-data-[invalid=true]:ring-destructive/10  dark:in-data-[invalid=true]:border-destructive dark:in-data-[invalid=true]:ring-destructive/20
    ${styles.root}
  `,
  {
    variants: {
      shape: {
        pill: "rounded-full",
        square: "rounded-md",
      },
      size: {
        sm: 'h-(--c-switch-height-sm) w-(--c-switch-width-sm)',
        md: 'h-(--c-switch-height-md) w-(--c-switch-width-md)',
        lg: 'h-(--c-switch-height-lg) w-(--c-switch-width-lg)',
        xl: 'h-(--c-switch-height-xl) w-(--c-switch-width-xl)',
      },
      permanent: {
        true: "bg-input",
        false: "data-[state=checked]:bg-primary data-checked:bg-primary",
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
  `pointer-events-none block bg-white w-1/2 h-[calc(100%-4px)] shadow-lg ring-0 transition-transform start-0 
  data-[state=unchecked]:translate-x-0.5 data-unchecked:translate-x-0.5 
  data-[state=checked]:translate-x-[calc(100%-2px)] data-checked:translate-x-[calc(100%-2px)] 
  rtl:data-[state=unchecked]:-translate-x-0.5  rtl:data-unchecked:-translate-x-0.5 
  rtl:data-[state=checked]:-translate-x-[calc(100%-2px)] rtl:data-checked:-translate-x-[calc(100%-2px)]`,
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

const switchIndicatorVariants = cva(
  "text-sm font-medium absolute mx-[2px] top-1/2 w-1/2 -translate-y-1/2 flex pointer-events-none items-center justify-center text-center transition-transform duration-300 [transition-timing-function:cubic-bezier(0.16,1,0.3,1)]",
  {
    variants: {
      state: {
        on: "start-0",
        off: "end-0",
      },
      permanent: {
        true: "",
        false: "",
      },
    },
    compoundVariants: [
      {
        state: "on",
        permanent: false,
        className:
          "text-primary-foreground peer-data-[state=unchecked]:invisible peer-data-[state=unchecked]:translate-x-full rtl:peer-data-[state=unchecked]:-translate-x-full",
      },
      {
        state: "off",
        permanent: false,
        className:
          "peer-data-[state=checked]:invisible -translate-x-full rtl:translate-x-full peer-data-[state=unchecked]:translate-x-0",
      },
      {
        state: "on",
        permanent: true,
        className: "start-0",
      },
      {
        state: "off",
        permanent: true,
        className: "end-0",
      },
    ],
    defaultVariants: {
      state: "off",
      permanent: false,
    },
  },
);

export { switchVariants, switchThumbVariants, switchIndicatorVariants };
