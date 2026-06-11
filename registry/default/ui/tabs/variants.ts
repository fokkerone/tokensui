import { cva } from "class-variance-authority";
import { tokens } from "@/lib/utils";
import { tabsTriggerSizes } from "./tokens";

// ── Tabs List ─────────────────────────────────────────────────────────────────

export const tabsListVariants = cva("flex items-center shrink-0", {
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
      xs: "gap-(--tabs-gap-xs)",
      sm: "gap-(--tabs-gap-sm)",
      md: "gap-(--tabs-gap-md)",
      lg: "gap-(--tabs-gap-lg)",
    },
  },
  compoundVariants: [
    // Default variant — add container padding
    { variant: "default", size: "xs", className: "p-2" },
    { variant: "default", size: "sm", className: "p-2" },
    { variant: "default", size: "md", className: "p-1" },
    { variant: "default", size: "lg", className: "p-2" },
    // Rounded container

    {
      variant: "default",
      shape: "default",
      size: "xs",
      className: "rounded-(--tabs-radius)",
    },
    {
      variant: "default",
      shape: "default",
      size: "sm",
      className: "rounded-(--tabs-radius)",
    },
    {
      variant: "default",
      shape: "default",
      size: "md",
      className: "rounded-(--tabs-radius)",
    },
    {
      variant: "default",
      shape: "default",
      size: "lg",
      className: "rounded-(--tabs-radius)",
    },
    // Line — wider gaps
    { variant: "line", size: "xs", className: "gap-4" },
    { variant: "line", size: "sm", className: "gap-4" },
    { variant: "line", size: "md", className: "gap-8" },
    { variant: "line", size: "lg", className: "gap-9" },
    // Pill shape
    {
      variant: "default",
      shape: "pill",
      className: "rounded-full [&_[role=tab]]:rounded-full",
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
  },
});

// ── Tabs Trigger ──────────────────────────────────────────────────────────────

// Variants for TabsTrigger
export const tabsTriggerVariants = cva(
  "shrink-0 cursor-pointer whitespace-nowrap inline-flex justify-center items-center font-medium ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&:hover_svg]:text-primary [&[data-state=active]_svg]:text-primary",
  {
    variants: {
      variant: {
        default:
          "text-muted-foreground data-[state=active]:bg-background hover:text-foreground data-[state=active]:text-foreground data-[state=active]:shadow-xs data-[state=active]:shadow-black/5",
        button:
          "focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 rounded-lg text-accent-foreground hover:text-foreground data-[state=active]:bg-accent data-[state=active]:text-foreground",
        line: "border-b-2 text-muted-foreground border-transparent data-[state=active]:border-primary hover:text-primary data-[state=active]:text-primary data-[state=active]:border-primary data-[state=active]:text-primary",
      },
      size: {
        lg: "gap-2.5 [&_svg]:size-5 text-sm",
        md: "gap-2 [&_svg]:size-4 text-sm",
        sm: "gap-1.5 [&_svg]:size-3.5 text-xs",
        xs: "gap-1 [&_svg]:size-3.5 text-xs",
      },
    },
    compoundVariants: [
      { variant: "default", size: "lg", className: "py-2.5 px-4 rounded-md" },
      { variant: "default", size: "md", className: "py-1.5 px-3 rounded-md" },
      { variant: "default", size: "sm", className: "py-1.5 px-2.5 rounded-sm" },
      { variant: "default", size: "xs", className: "py-1 px-2 rounded-sm" },

      { variant: "button", size: "lg", className: "py-3 px-4 rounded-lg" },
      { variant: "button", size: "md", className: "py-2.5 px-3 rounded-lg" },
      { variant: "button", size: "sm", className: "py-2 px-2.5 rounded-md" },
      { variant: "button", size: "xs", className: "py-1.5 px-2 rounded-md" },

      { variant: "line", size: "lg", className: "py-3" },
      { variant: "line", size: "md", className: "py-2.5" },
      { variant: "line", size: "sm", className: "py-2" },
      { variant: "line", size: "xs", className: "py-1.5" },
    ],
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);
