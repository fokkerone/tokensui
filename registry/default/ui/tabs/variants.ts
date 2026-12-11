import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";

// ── Tabs List ─────────────────────────────────────────────────────────────────

export const tabsListVariants = cva(`flex items-center shrink-0 ${styles.root}`, {
  variants: {
    variant: {
      default: "bg-muted",
      button: "",
      line: "border-b border-border",
    },
    shape: {
      default: "",
      pill: "rounded-full",
    },
    size: {
      xs: "p-(--c-tabs-list-p-xs)",
      sm: "p-(--c-tabs-list-p-sm)",
      md: "p-(--c-tabs-list-p-md)",
      lg: "p-(--c-tabs-list-p-lg)",
    },
  },
  compoundVariants: [
    // Rounded container
    { variant: "default", shape: "default", size: "xs", className: "rounded-(--c-tabs-list-radius-xs)" },
    { variant: "default", shape: "default", size: "sm", className: "rounded-(--c-tabs-list-radius-sm)" },
    {
      variant: "default",
      shape: "default",
      size: "md",
      className: "rounded-(--c-tabs-list-radius-md) p-(--c-tabs-list-p-default-md)",
    },
    { variant: "default", shape: "default", size: "lg", className: "rounded-(--c-tabs-list-radius-lg)" },
    // Line — wider gaps
    { variant: "line", size: "xs", className: "gap-(--c-tabs-list-gap-xs) py-0" },
    { variant: "line", size: "sm", className: "gap-(--c-tabs-list-gap-sm) py-0" },
    { variant: "line", size: "md", className: "gap-(--c-tabs-list-gap-md) py-0" },
    { variant: "line", size: "lg", className: "gap-(--c-tabs-list-gap-lg) py-0" },
    // Pill shape
    {
      variant: "default",
      shape: "pill",
      className: "rounded-full **:[[role=tab]]:rounded-full",
    },
    {
      variant: "button",
      shape: "pill",
      className: "rounded-full **:[[role=tab]]:rounded-full",
    },
  ],

  defaultVariants: {
    variant: "default",
    size: "sm",
    shape: "default",
  },
});

// ── Tabs Trigger ──────────────────────────────────────────────────────────────

// Variants for TabsTrigger
export const tabsTriggerVariants = cva(
  `shrink-0 cursor-pointer whitespace-nowrap inline-flex justify-center items-center font-medium ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&:hover_svg]:text-primary [&[data-state=active]_svg]:text-primary ${styles.root}`,
  {
    variants: {
      variant: {
        default:
          "text-muted-foreground data-active:bg-background data-active:text-foreground data-[state=active]:bg-background hover:text-foreground data-active:text-foreground data-[state=active]:text-foreground data-[state=active]:shadow-xs data-[state=active]:shadow-black/5",
        button:
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-accent-foreground hover:text-foreground data-active:bg-accent data-[state=active]:bg-accent data-active:text-foreground data-[state=active]:text-foreground",
        line: "text-muted-foreground border-transparent data-active:border-primary data-[state=active]:border-primary hover:text-primary data-[state=active]:text-primary data-[state=active]:border-primary data-[state=active]:text-primary",
      },
      size: {
        xs: "px-(--c-tabs-px-xs) py-(--c-tabs-py-xs) gap-(--c-tabs-gap-xs) text-(length:--c-tabs-text-xs) [&_svg]:size-(--c-tabs-icon-size-xs)",
        sm: "px-(--c-tabs-px-sm) py-(--c-tabs-py-sm) gap-(--c-tabs-gap-sm) text-(length:--c-tabs-text-sm) [&_svg]:size-(--c-tabs-icon-size-sm)",
        md: "px-(--c-tabs-px-md) py-(--c-tabs-py-md) gap-(--c-tabs-gap-md) text-(length:--c-tabs-text-md) [&_svg]:size-(--c-tabs-icon-size-md)",
        lg: "px-(--c-tabs-px-lg) py-(--c-tabs-py-lg) gap-(--c-tabs-gap-lg) text-(length:--c-tabs-text-lg) [&_svg]:size-(--c-tabs-icon-size-lg)",
      },
    },
    compoundVariants: [
      { variant: "default", size: "lg", className: "py-(--c-tabs-py-default-lg) rounded-(--c-tabs-radius-md)" },
      { variant: "default", size: "md", className: "py-(--c-tabs-py-default-md) rounded-(--c-tabs-radius-md)" },
      { variant: "default", size: "sm", className: "py-(--c-tabs-py-default-sm) rounded-(--c-tabs-radius-sm)" },
      { variant: "default", size: "xs", className: "py-(--c-tabs-py-default-xs) rounded-(--c-tabs-radius-sm)" },

      { variant: "button", size: "lg", className: "rounded-(--c-tabs-radius-lg)" },
      { variant: "button", size: "md", className: "rounded-(--c-tabs-radius-lg)" },
      { variant: "button", size: "sm", className: "rounded-(--c-tabs-radius-md)" },
      { variant: "button", size: "xs", className: "rounded-(--c-tabs-radius-md)" },

      { variant: "line", size: "lg", className: "border-b-(length:--c-tabs-border-width-lg)" },
      { variant: "line", size: "md", className: "border-b-(length:--c-tabs-border-width-md)" },
      { variant: "line", size: "sm", className: "border-b-(length:--c-tabs-border-width-sm)" },
      { variant: "line", size: "xs", className: "border-b-(length:--c-tabs-border-width-xs)" },
    ],
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);
