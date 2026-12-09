import { cva } from "class-variance-authority";
import { tokens } from "@/lib/utils";
import { progressColors, progressSizes } from "./tokens";
import styles from "./tokens.module.css";

/**
 * Progress variants — uses the CSS-var token pattern (same as badge).
 *
 * How it works:
 *  1. `variant` sets the color slot var: --progress-color
 *  2. `appearance` controls the track background:
 *     - default → bg-secondary (neutral muted track)
 *     - light   → 15% tint of --progress-color
 *  3. `size` applies height vars from :root (--progress-height-sm/md/lg)
 *  4. The indicator always uses bg-(--progress-color)
 */

export const progressTrackVariants = cva(
  `relative w-full overflow-hidden rounded-(--progress-radius) ${styles.root}`,
  {
    variants: {
      // ── Colour slot (sets --progress-color) ──────────────────────────
      variant: {
        primary: tokens(progressColors, "primary"),
        secondary: tokens(progressColors, "secondary"),
      },

      // ── Appearance (controls track background) ────────────────────────
      appearance: {
        // Neutral track — solid muted background
        default: "bg-secondary",

        // Tinted track — 15% tint of the indicator colour
        light: "bg-[color-mix(in_oklch,var(--progress-color)_15%,transparent)]",
      },

      // ── Size (consumes --progress-height-* sizing tokens from :root) ──
      size: {
        sm: tokens(progressSizes, "sm"),
        md: tokens(progressSizes, "md"),
        lg: tokens(progressSizes, "lg"),
      },
    },

    defaultVariants: {
      variant: "primary",
      appearance: "default",
      size: "md",
    },
  },
);

// The indicator always just fills with the colour slot.
// Kept as a cva so it can be extended later (e.g. striped, animated).
export const progressIndicatorVariants = cva(
  `h-full w-full flex-1 bg-(--progress-color) transition-all ${styles.root}`,
);
