import { cva } from "class-variance-authority";

import { tokens } from "@/lib/utils";
import { badgeColors, badgeSizes } from "./tokens";
import styles from "./tokens.module.css";

/**
 * Badge variants — uses the CSS-var token pattern.
 *
 * How it works:
 *  1. `variant` sets colour slot vars: --badge-bg, --badge-text
 *  2. `appearance` consumes those slots: bg-(--badge-bg), text-(--badge-text)
 *  3. `size` applies sizing vars from :root (compiled from tokens/components/badge.json):
 *     h-(--badge-height-sm), px-(--badge-px-sm), etc.
 *  4. Themes can override --badge-* or --brand-primary in .theme-X { }
 *     without touching this file.
 */
export const badgeVariants = cva(
  `inline-flex items-center whitespace-nowrap justify-center
   border border-transparent font-medium
   rounded-(--badge-radius)
   focus:ring-offset-2 ring-offset-background
   [&_svg]:-ms-px [&_svg]:shrink-0 ${styles.root}`,
  {
    variants: {
      // ── Colour slots (set --badge-bg + --badge-text) ──────────────────
      variant: {
        primary: tokens(badgeColors, "primary"),
        secondary: tokens(badgeColors, "secondary"),
        success: tokens(badgeColors, "success"),
        warning: tokens(badgeColors, "warning"),
        info: tokens(badgeColors, "info"),
        destructive: tokens(badgeColors, "destructive"),
        // Legacy alias: outline = secondary colour + outline appearance
        outline: [
          tokens(badgeColors, "secondary"),
          "bg-transparent border-[color-mix(in_oklch,var(--badge-bg)_60%,transparent)] text-[--badge-text-light,var(--badge-bg)]",
        ].join(" "),
      },

      // ── Appearance (consumes colour slots) ────────────────────────────
      appearance: {
        // Solid fill: directly use the slot vars
        default: "bg-(--badge-bg) text-(--badge-text)",

        // Tinted fill: 20% tint of bg, fg = the bg colour itself
        light: [
          "bg-[color-mix(in_oklch,var(--badge-bg)_20%,transparent)]",
          "border-[color-mix(in_oklch,var(--badge-bg)_30%,transparent)]",
          "text-[--badge-text-light,var(--badge-bg)]",
        ].join(" "),

        // Transparent with coloured border + text
        outline: [
          "bg-transparent",
          "border-[color-mix(in_oklch,var(--badge-bg)_60%,transparent)]",
          "text-[--badge-text-light,var(--badge-bg)]",
        ].join(" "),

        // Fully transparent, just coloured text
        ghost:
          "bg-transparent border-transparent text-[--badge-text-light,var(--badge-bg)]",
      },

      // ── Size (consumes --badge-* sizing tokens from :root) ────────────
      size: {
        xs: tokens(badgeSizes, "sm"),
        sm: tokens(badgeSizes, "sm"),
        md: tokens(badgeSizes, "md"),
        lg: tokens(badgeSizes, "lg"),
        // Legacy alias
        xl: tokens(badgeSizes, "lg"),
      },

      // ── Shape ─────────────────────────────────────────────────────────
      shape: {
        square: "rounded-none",
        rounded: "rounded-(--badge-radius)",
        circle: "rounded-full",
      },

      // ── States ────────────────────────────────────────────────────────
      disabled: {
        true: "opacity-50 pointer-events-none",
      },
    },

    // ── Compound Variants ─────────────────────────────────────────────────
    // Override --badge-text-light for cases where the auto-computed fg
    // (= the bg colour) doesn't have sufficient contrast.
    compoundVariants: [
      // Success light / outline need a darker green text for contrast
      {
        variant: "success",
        appearance: ["light", "outline"],
        className:
          "[--badge-text-light:var(--color-success-foreground-inverse)]",
      },
      // Warning needs explicit yellow text
      {
        variant: "warning",
        appearance: ["light", "outline", "ghost"],
        className:
          "dark:[--badge-text-light:var(--color-amber-400)] [--badge-text-light:var(--color-amber-700)]",
      },
      // Info needs explicit blue text
      {
        variant: "info",
        appearance: ["light", "outline", "ghost"],
        className:
          "dark:[--badge-text-light:var(--color-blue-400)] [--badge-text-light:var(--color-blue-800)]",
      },
      // Destructive needs explicit red text
      {
        variant: "destructive",
        appearance: ["light", "outline", "ghost"],
        className:
          "dark:[--badge-text-light:var(--color-rose-400)] [--badge-text-light:var(--color-red-700)]",
      },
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
  `cursor-pointer transition-all inline-flex items-center justify-center leading-none
   [&>svg]:opacity-100! p-0 rounded-md -me-0.5 opacity-60 hover:opacity-100`,
  {
    variants: {
      variant: {
        default: "",
        destructive: "bg-destructive text-destructive-foreground",
      },
      size: {
        sm: "size-4 [&>svg]:size-3",
        md: "size-4 [&>svg]:size-3.5",
        lg: "size-5 [&>svg]:size-4",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "md",
    },
  },
);
