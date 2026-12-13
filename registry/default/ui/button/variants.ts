import { cva } from 'class-variance-authority'
import styles from './button.module.css'
import tokenStyles from './tokens.module.css'

export const buttonVariants = cva(
  `inline-flex items-center justify-center whitespace-nowrap border-solid
   transition-all disabled:pointer-events-none disabled:opacity-(--c-button-opacity-disabled)
   [&_svg]:pointer-events-none [&_svg]:shrink-0
   outline-none focus-visible:border-(--c-button-border-focus) focus-visible:ring-(length:--c-button-ring-width) focus-visible:ring-(--c-button-ring)
   active:not-aria-[haspopup]:translate-y-px
   aria-invalid:border-(--c-button-border-invalid) aria-invalid:ring-(length:--c-button-ring-width) aria-invalid:ring-(--c-button-ring-invalid)
   shrink-0 select-none ${tokenStyles.root} ${styles.button}`,
  {
    variants: {
      variant: {
        default: styles.default,
        destructive: `${styles.destructive} focus-visible:border-(--c-button-destructive-border-focus) focus-visible:ring-(--c-button-destructive-ring)`,
        outline: styles.outline,
        secondary: styles.secondary,
        ghost: styles.ghost,
        link: `${styles.link} underline-offset-4 hover:underline`,
        icon: styles.icon,
        // Tailwind shadow composes with the focus ring; a module box-shadow would be replaced by it
        dashed: `${styles.dashed} border-dashed shadow-(--c-button-dashed-shadow)`,
      },

      size: {
        xs: styles.xs,
        sm: styles.sm,
        md: styles.md,
        lg: styles.lg,
        xl: styles.xl,
        icon: styles.iconMd,
        'icon-xs': styles.iconXs,
        'icon-sm': styles.iconSm,
        'icon-lg': styles.iconLg,
        'icon-xl': styles.iconXl,
      },

      shape: {
        squared: 'rounded-none',
        rounded: '',
        round: 'rounded-full',
      },
    },

    defaultVariants: {
      variant: 'default',
      size: 'md',
      shape: 'rounded',
    },
  },
)
