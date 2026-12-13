import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./tabs.module.css";

// ── Tabs List ─────────────────────────────────────────────────────────────────

export const tabsListVariants = cva(`flex items-center shrink-0 ${styles.root}`, {
  variants: {
    variant: {
      default: local.listDefault,
      button: "",
      line: `border-b ${local.listLine}`,
    },
    shape: {
      default: "",
      pill: "rounded-full",
    },
    size: {
      xs: local.listSizeXs,
      sm: local.listSizeSm,
      md: local.listSizeMd,
      lg: local.listSizeLg,
    },
  },
  compoundVariants: [
    // Rounded container
    { variant: "default", shape: "default", size: "xs", className: local.listCompound },
    { variant: "default", shape: "default", size: "sm", className: local.listCompound2 },
    {
      variant: "default",
      shape: "default",
      size: "md",
      className: local.listCompound3,
    },
    { variant: "default", shape: "default", size: "lg", className: local.listCompound4 },
    // Line — wider gaps
    { variant: "line", size: "xs", className: `py-0 ${local.listCompound5}` },
    { variant: "line", size: "sm", className: `py-0 ${local.listCompound6}` },
    { variant: "line", size: "md", className: `py-0 ${local.listCompound7}` },
    { variant: "line", size: "lg", className: `py-0 ${local.listCompound8}` },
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
  `shrink-0 cursor-pointer whitespace-nowrap inline-flex justify-center items-center font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:shrink-0 ${styles.root} ${local.trigger}`,
  {
    variants: {
      variant: {
        default:
          local.triggerDefault,
        button:
          `focus-visible:ring-offset-2 ${local.triggerButton}`,
        line: local.triggerLine,
      },
      size: {
        xs: local.triggerSizeXs,
        sm: local.triggerSizeSm,
        md: local.triggerSizeMd,
        lg: local.triggerSizeLg,
      },
    },
    compoundVariants: [
      { variant: "default", size: "lg", className: local.triggerCompound },
      { variant: "default", size: "md", className: local.triggerCompound2 },
      { variant: "default", size: "sm", className: local.triggerCompound3 },
      { variant: "default", size: "xs", className: local.triggerCompound4 },

      { variant: "button", size: "lg", className: local.triggerCompound5 },
      { variant: "button", size: "md", className: local.triggerCompound6 },
      { variant: "button", size: "sm", className: local.triggerCompound7 },
      { variant: "button", size: "xs", className: local.triggerCompound8 },

      { variant: "line", size: "lg", className: local.triggerCompound9 },
      { variant: "line", size: "md", className: local.triggerCompound10 },
      { variant: "line", size: "sm", className: local.triggerCompound11 },
      { variant: "line", size: "xs", className: local.triggerCompound12 },
    ],
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);
