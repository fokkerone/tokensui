import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

const alertVariants = cva(
  `relative flex items-stretch w-full group-[.toaster]:w-(--width) ${styles.root}`,
  {
    variants: {
      variant: {
        secondary: "",
        primary: "",
        destructive: "",
        success: "",
        info: "",
        mono: "",
        warning: "",
      },
      icon: {
        primary: "",
        destructive: "",
        success: "",
        info: "",
        warning: "",
      },
      appearance: {
        solid: "",
        outline: "",
        light: "",
        stroke: "text-foreground",
      },
      size: {
        lg: "rounded-(--c-alert-radius-lg) px-(--c-alert-px-lg) py-(--c-alert-py-lg) gap-(--c-alert-gap-lg) text-(length:--c-alert-text-lg) leading-6 [&>[data-slot=alert-icon]>svg]:size-(--c-alert-icon-size-lg) *:data-slot=alert-icon:mt-0.5 [&_[data-slot=alert-close]]:mt-1",
        md: "rounded-(--c-alert-radius-md) px-(--c-alert-px-md) py-(--c-alert-py-md) gap-(--c-alert-gap-md) text-(length:--c-alert-text-md) leading-5 [&>[data-slot=alert-icon]>svg]:size-(--c-alert-icon-size-md) *:data-slot=alert-icon:mt-0 [&_[data-slot=alert-close]]:mt-0.5",
        sm: "rounded-(--c-alert-radius-sm) px-(--c-alert-px-sm) py-(--c-alert-py-sm) gap-(--c-alert-gap-sm) text-(length:--c-alert-text-sm) leading-4 [&>[data-slot=alert-icon]>svg]:size-(--c-alert-icon-size-sm) *:data-alert-icon:mt-0.5 [&_[data-slot=alert-close]]:mt-0.25 [&_[data-slot=alert-close]_svg]:size-3.5",
      },
    },
    compoundVariants: [
      /* Solid */
      {
        variant: "secondary",
        appearance: "solid",
        className: "bg-muted text-foreground",
      },
      {
        variant: "primary",
        appearance: "solid",
        className: "bg-primary text-primary-foreground",
      },
      {
        variant: "destructive",
        appearance: "solid",
        className: "bg-destructive text-destructive-foreground",
      },
      {
        variant: "success",
        appearance: "solid",
        className:
          "bg-[var(--color-success,var(--color-green-500))] text-[var(--color-success-foreground,var(--color-white))]",
      },
      {
        variant: "info",
        appearance: "solid",
        className:
          "bg-[var(--color-info,var(--color-violet-600))] text-[var(--color-info-foreground,var(--color-white))]",
      },
      {
        variant: "warning",
        appearance: "solid",
        className:
          "bg-[var(--color-warning,var(--color-yellow-500))] text-[var(--color-warning-foreground,var(--color-white))]",
      },
      {
        variant: "mono",
        appearance: "solid",
        className:
          "bg-zinc-950 text-white dark:bg-zinc-300 dark:text-black *:data-slot-[alert=close]:text-white",
      },

      /* Outline */
      {
        variant: "secondary",
        appearance: "outline",
        className:
          "border-(length:--c-alert-border-width) border-border bg-background text-foreground [&_[data-slot=alert-close]]:text-foreground",
      },
      {
        variant: "primary",
        appearance: "outline",
        className:
          "border-(length:--c-alert-border-width) border-border bg-background text-primary [&_[data-slot=alert-close]]:text-foreground",
      },
      {
        variant: "destructive",
        appearance: "outline",
        className:
          "border-(length:--c-alert-border-width) border-border bg-background text-destructive [&_[data-slot=alert-close]]:text-foreground",
      },
      {
        variant: "success",
        appearance: "outline",
        className:
          "border-(length:--c-alert-border-width) border-border bg-background text-[var(--color-success,var(--color-green-500))] [&_[data-slot=alert-close]]:text-foreground",
      },
      {
        variant: "info",
        appearance: "outline",
        className:
          "border-(length:--c-alert-border-width) border-border bg-background text-[var(--color-info,var(--color-violet-600))] [&_[data-slot=alert-close]]:text-foreground",
      },
      {
        variant: "warning",
        appearance: "outline",
        className:
          "border-(length:--c-alert-border-width) border-border bg-background text-[var(--color-warning,var(--color-yellow-500))] [&_[data-slot=alert-close]]:text-foreground",
      },
      {
        variant: "mono",
        appearance: "outline",
        className:
          "border-(length:--c-alert-border-width) border-border bg-background text-foreground [&_[data-slot=alert-close]]:text-foreground",
      },

      /* Light */
      {
        variant: "secondary",
        appearance: "light",
        className: "bg-muted border-(length:--c-alert-border-width) border-border text-foreground",
      },
      {
        variant: "primary",
        appearance: "light",
        className:
          "text-foreground bg-[var(--color-primary-soft,var(--color-blue-50))] border-(length:--c-alert-border-width) border-[var(--color-primary-alpha,var(--color-blue-100))] [&_[data-slot=alert-icon]]:text-primary dark:bg-[var(--color-primary-soft,var(--color-blue-950))] dark:border-[var(--color-primary-alpha,var(--color-blue-900))]",
      },
      {
        variant: "destructive",
        appearance: "light",
        className:
          "bg-[var(--color-destructive-soft,var(--color-red-50))] border-(length:--c-alert-border-width) border-[var(--color-destructive-alpha,var(--color-red-100))] text-foreground [&_[data-slot=alert-icon]]:text-destructive dark:bg-[var(--color-destructive-soft,var(--color-red-950))] dark:border-[var(--color-destructive-alpha,var(--color-red-900))] ",
      },
      {
        variant: "success",
        appearance: "light",
        className:
          "bg-[var(--color-success-soft,var(--color-green-50))] border-(length:--c-alert-border-width) border-[var(--color-success-alpha,var(--color-green-200))] text-foreground [&_[data-slot=alert-icon]]:text-[var(--color-success-foreground,var(--color-green-600))] dark:bg-[var(--color-success-soft,var(--color-green-950))] dark:border-[var(--color-success-alpha,var(--color-green-900))]",
      },
      {
        variant: "info",
        appearance: "light",
        className:
          "bg-[var(--color-info-soft,var(--color-violet-50))] border-(length:--c-alert-border-width) border-[var(--color-info-alpha,var(--color-violet-100))] text-foreground [&_[data-slot=alert-icon]]:text-[var(--color-info-foreground,var(--color-violet-600))] dark:bg-[var(--color-info-soft,var(--color-violet-950))] dark:border-[var(--color-info-alpha,var(--color-violet-900))]",
      },
      {
        variant: "warning",
        appearance: "light",
        className:
          "bg-[var(--color-warning-soft,var(--color-yellow-50))] border-(length:--c-alert-border-width) border-[var(--color-warning-alpha,var(--color-yellow-200))] text-foreground [&_[data-slot=alert-icon]]:text-[var(--color-warning-foreground,var(--color-yellow-600))] dark:bg-[var(--color-warning-soft,var(--color-yellow-950))] dark:border-[var(--color-warning-alpha,var(--color-yellow-900))]",
      },

      /* Mono */
      {
        variant: "mono",
        icon: "primary",
        className: "[&_[data-slot=alert-icon]]:text-primary",
      },
      {
        variant: "mono",
        icon: "warning",
        className:
          "[&_[data-slot=alert-icon]]:text-[var(--color-warning-foreground,var(--color-yellow-600))]",
      },
      {
        variant: "mono",
        icon: "success",
        className:
          "[&_[data-slot=alert-icon]]:text-[var(--color-success-foreground,var(--color-green-600))]",
      },
      {
        variant: "mono",
        icon: "destructive",
        className: "[&_[data-slot=alert-icon]]:text-destructive",
      },
      {
        variant: "mono",
        icon: "info",
        className:
          "[&_[data-slot=alert-icon]]:text-[var(--color-info-foreground,var(--color-violet-600))]",
      },
    ],
    defaultVariants: {
      variant: "secondary",
      appearance: "solid",
      size: "md",
    },
  },
);

export { alertVariants };
