import { cva } from 'class-variance-authority'
import styles from './button.module.css'
import tokenStyles from './tokens.module.css'

export const buttonVariants = cva(
  `inline-flex items-center justify-center whitespace-nowrap border-solid
   transition-all disabled:pointer-events-none disabled:opacity-50
   [&_svg]:pointer-events-none [&_svg]:shrink-0
   outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30
   active:not-aria-[haspopup]:translate-y-px
   aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40
   shrink-0 select-none ${tokenStyles.root} ${styles.button}`,
  {
    variants: {
      variant: {
        default: styles.default,
        destructive: `${styles.destructive} focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40`,
        outline: styles.outline,
        secondary: styles.secondary,
        ghost: styles.ghost,
        link: 'border-transparent text-primary underline-offset-4 hover:underline',
        icon: 'border-transparent hover:bg-accent hover:text-accent-foreground',
        dashed:
          'border-dashed border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground',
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
