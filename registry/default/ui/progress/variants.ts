import { cva } from "class-variance-authority";
import styles from "./tokens.module.css";
import local from "./progress.module.css";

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
  `relative w-full overflow-hidden ${styles.root} ${local.track}`,
  {
    variants: {
      // ── Colour slot (sets --progress-color) ──────────────────────────
      variant: {
        primary: local.trackPrimary,
        secondary: "[--progress-color:var(--color-secondary-foreground)]",
      },

      // ── Appearance (controls track background) ────────────────────────
      appearance: {
        // Neutral track — solid muted background
        default: local.trackAppearanceDefault,

        // Tinted track — 15% tint of the indicator colour
        light: local.trackAppearanceLight,
      },

      // ── Size (consumes --progress-height-* sizing tokens from :root) ──
      size: {
        sm: local.trackSizeSm,
        md: local.trackSizeMd,
        lg: local.trackSizeLg,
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
  `h-full w-full flex-1 transition-all ${styles.root} ${local.indicator}`,
);
