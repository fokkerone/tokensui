import { cva } from "class-variance-authority";

import styles from "./badge.module.css";
import tokenStyles from "./tokens.module.css";


/**
 * Badge variants — uses the CSS-var token pattern.
 *
 * How it works:
 *  1. `variant` (module class) sets colour slot vars: --badge-bg, --badge-text
 *  2. `appearance` consumes those slots: bg-(--badge-bg), text-(--badge-text)
 *  3. colour slots and sizes come from badge.module.css (--c-badge-* tokens).
 *  4. Themes/contexts override the public --badge-* vars; this file stays untouched.
 */
export const badgeVariants = cva(
  `inline-flex items-center whitespace-nowrap justify-center
   border-solid border-transparent
   focus:ring-(--badge-bg)/50 focus:ring-offset-2 ring-offset-background
   [&_svg]:-ms-px [&_svg]:shrink-0 ${tokenStyles.root} ${styles.badge}`,
  {
    variants: {
      // ── Colour slots (set --badge-bg + --badge-text) ──────────────────
      variant: {
        primary: styles.primary,
        secondary: styles.secondary,
        success: styles.success,
        warning: styles.warning,
        info: styles.info,
        destructive: styles.destructive,
        // Legacy alias: outline = secondary colour + outline appearance
        outline: [
          styles.secondary,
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
        xs: styles.sm,
        sm: styles.sm,
        md: styles.md,
        lg: styles.lg,
        // Legacy alias
        xl: styles.lg,
      },

      // ── Shape ─────────────────────────────────────────────────────────
      shape: {
        square: "rounded-none",
        rounded: "",
        circle: "rounded-full",
      },

      // ── States ────────────────────────────────────────────────────────
      disabled: {
        true: "opacity-50 pointer-events-none",
      },
    },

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
