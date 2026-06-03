import { cva } from "class-variance-authority";
import styles from "./button.module.css";
import "./button.css";

export const buttonVariants = cva(
  `focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 
  dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50 
  border border-transparent bg-clip-padding text-sm font-medium focus-visible:ring-[3px] aria-invalid:ring-[3px] [&_svg:not([class*='size-'])]:size-4 inline-flex items-center justify-center whitespace-nowrap transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none 
  shrink-0 [&_svg]:shrink-0 outline-none group/button select-none ${styles.root}`,
  {
    variants: {
      variant: {
        default:
          "bg-button-brand dark:bg-primary/40 dark:hover:text-background  dark:hover:bg-primary text-primary-foreground dark:text-primary hover:bg-primary/80",
        outline:
          "border-border bg-transparent hover:bg-input/50 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
        dashed:
          "border-border border-dashed bg-transparent hover:bg-input/50 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground",
        icon: "bg-transparent hover:bg-transparent hover:[&_svg]:text-foreground aria-expanded:transparent",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground dark:hover:bg-muted/50 aria-expanded:bg-muted aria-expanded:text-foreground",
        destructive: `bg-destructive dark:bg-destructive/60 hover:bg-destructive/20 
          focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 
          text-destructive-foreground focus-visible:border-destructive/40 dark:hover:bg-destructive/30`,
        link: "text-primary underline-offset-4 hover:underline",
      },

      shape: {
        squared: "rounded-none",
        rounded: "",
        round: "rounded-full",
      },
      size: {
        md: "rc-md hc-md gap-1.5 p-comp-md has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 text-md",
        xs: "rc-md hc-xs gap-1 p-comp-xs text-xs has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3 text-[0.675rem]",
        sm: "rc-md hc-sm gap-1 p-comp-sm has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        lg: "rc-md hc-lg gap-1.5 p-comp-lg has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3 text-md",
        xl: "rc-md hc-xl gap-2 p-comp-xl has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3 text-lg",

        icon: "size-md",
        "icon-xs": "size-xs [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-sm",
        "icon-lg": "size-lg",
        "icon-xl": "size-xl",
      },
    },
    compoundVariants: [
      // {
      //   shape: "rounded",
      //   size: "lg",
      //   className: "radii-comp-lg",
      // },
      // {
      //   shape: "rounded",
      //   size: "md",
      //   className: "radii-comp-md",
      // },
    ],

    defaultVariants: {
      variant: "default",
      size: "md",
      shape: "rounded",
    },
  },
);
