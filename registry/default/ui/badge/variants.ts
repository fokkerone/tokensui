import { cva } from "class-variance-authority";
import styles from "./badge.module.css";

export const badgeVariants = cva(
  `${styles.root} inline-flex items-center whitespace-nowrap 
  justify-center border border-transparent font-medium 
  focus:outline-hidden focus:ring-2 focus:ring-ring 
  focus:ring-offset-2 [&_svg]:-ms-px [&_svg]:shrink-0`,
  {
    variants: {
      variant: {
        primary: "bg-primary text-primary-foreground",
        secondary: "bg-secondary text-secondary-foreground",
        success: "bg-success text-success-foreground",
        warning: "bg-warning text-warning-foreground",
        info: "bg-info text-info-foreground",
        outline:
          "bg-transparent border border-border text-secondary-foreground",
        destructive: "bg-destructive text-destructive-foreground",
      },
      appearance: {
        default: "",
        light: "",
        outline: "",
        ghost: "border-transparent bg-transparent",
      },
      disabled: {
        true: "opacity-50 pointer-events-none",
      },
      size: {
        xs: "h-sem-sm px-1.5 min-w-5 gap-1 text-[0.6875rem] leading-3 [&_svg]:size-3",
        sm: "h-sem-sm px-1.5 min-w-5 gap-1 text-[0.6875rem] leading-3 [&_svg]:size-3",
        md: "sem-h-md px-3 min-w-6 gap-1.5 text-xs [&_svg]:size-3.5 ",
        lg: "sem-h-lg px-3 min-w-7 gap-1.5 text-xs [&_svg]:size-3.5",
        xl: "sem-h-xl px-5 min-w-8 gap-2 text-sm [&_svg]:size-4",
      },
      shape: {
        square: "rounded-none",
        rounded: "rounded-sm",
        circle: "rounded-full",
      },
    },
    compoundVariants: [
      /* Light */
      {
        variant: "primary",
        appearance: "light",
        className: "bg-primary/50 text-primary-foreground",
      },
      {
        variant: "secondary",
        appearance: "light",
        className:
          "bg-secondary dark:bg-secondary/50 text-secondary-foreground",
      },
      {
        variant: "success",
        appearance: "light",
        className:
          "text-[var(--color-success-accent,var(--color-green-800))] bg-[var(--color-success-soft,var(--color-green-100))] dark:bg-[var(--color-success-soft,var(--color-green-950))] dark:text-[var(--color-success-soft,var(--color-green-600))]",
      },
      {
        variant: "warning",
        appearance: "light",
        className:
          "text-[var(--color-warning-accent,var(--color-yellow-700))] bg-[var(--color-warning-soft,var(--color-yellow-100))] dark:bg-[var(--color-warning-soft,var(--color-yellow-950))] dark:text-[var(--color-warning-soft,var(--color-yellow-600))]",
      },
      {
        variant: "info",
        appearance: "light",
        className:
          "text-[var(--color-info-accent,var(--color-violet-700))] bg-[var(--color-info-soft,var(--color-violet-100))] dark:bg-[var(--color-info-soft,var(--color-violet-950))] dark:text-[var(--color-info-soft,var(--color-violet-400))]",
      },
      {
        variant: "destructive",
        appearance: "light",
        className:
          "text-[var(--color-destructive-accent,var(--color-red-700))] bg-[var(--color-destructive-soft,var(--color-red-50))] dark:bg-[var(--color-destructive-soft,var(--color-red-950))] dark:text-[var(--color-destructive-soft,var(--color-red-600))]",
      },
      /* Outline */
      {
        variant: "primary",
        appearance: "outline",
        className: " border-primary/50 bg-primary/30 text-primary",
      },
      {
        variant: "success",
        appearance: "outline",
        className:
          "border-success-foreground/70 bg-success/30 text-success-foreground",
      },
      {
        variant: "warning",
        appearance: "outline",
        className:
          "text-[var(--color-warning-accent,var(--color-yellow-700))] border-[var(--color-warning-soft,var(--color-yellow-200))] bg-[var(--color-warning-soft,var(--color-yellow-50))] dark:bg-[var(--color-warning-soft,var(--color-yellow-950))] dark:border-[var(--color-warning-soft,var(--color-yellow-900))] dark:text-[var(--color-warning-soft,var(--color-yellow-600))]",
      },
      {
        variant: "info",
        appearance: "outline",
        className:
          "text-[var(--color-info-accent,var(--color-violet-700))] border-[var(--color-info-soft,var(--color-violet-100))] bg-[var(--color-info-soft,var(--color-violet-50))] dark:bg-[var(--color-info-soft,var(--color-violet-950))] dark:border-[var(--color-info-soft,var(--color-violet-900))] dark:text-[var(--color-info-soft,var(--color-violet-400))]",
      },
      {
        variant: "destructive",
        appearance: "outline",
        className:
          "text-[var(--color-destructive-accent,var(--color-red-700))] border-[var(--color-destructive-soft,var(--color-red-100))] bg-[var(--color-destructive-soft,var(--color-red-50))] dark:bg-[var(--color-destructive-soft,var(--color-red-950))] dark:border-[var(--color-destructive-soft,var(--color-red-900))] dark:text-[var(--color-destructive-soft,var(--color-red-600))]",
      },
      /* Ghost */
      {
        variant: "primary",
        appearance: "ghost",
        className: "text-primary",
      },
      {
        variant: "secondary",
        appearance: "ghost",
        className: "text-secondary-foreground",
      },
      {
        variant: "success",
        appearance: "ghost",
        className: "text-[var(--color-success-accent,var(--color-green-500))]",
      },
      {
        variant: "warning",
        appearance: "ghost",
        className: "text-[var(--color-warning-accent,var(--color-yellow-500))]",
      },
      {
        variant: "info",
        appearance: "ghost",
        className: "text-[var(--color-info-accent,var(--color-violet-500))]",
      },
      {
        variant: "destructive",
        appearance: "ghost",
        className: "text-destructive",
      },
      { size: "sm", appearance: "ghost", className: "px-0" },
      { size: "md", appearance: "ghost", className: "px-0" },
      { size: "lg", appearance: "ghost", className: "px-0" },
      { size: "xl", appearance: "ghost", className: "px-0" },
    ],
    defaultVariants: {
      variant: "primary",
      appearance: "default",
      size: "md",
      shape: "rounded",
    },
  },
);

export const badgeButtonVariants = cva(
  `cursor-pointer transition-all inline-flex items-center justify-center leading-none [&>svg]:opacity-100! [&>svg]:size-3.5 p-0 
  rounded-md -me-0.5 opacity-60 hover:opacity-100`,
  {
    variants: {
      variant: {
        default: "",
        destructive: "bg-destructive text-destructive-foreground",
      },
      size: {
        xs: "size-4 [&>svg]:size-2.5",
        sm: "size-5 [&>svg]:size-3",
        md: "size-4 [&>svg]:size-3.5",
        lg: "size-5 [&>svg]:size-4",
        xl: "size-6 [&>svg]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);
