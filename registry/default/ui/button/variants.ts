import { cva } from 'class-variance-authority'
import styles from './button.module.css'
import tokenStyles from './tokens.module.css'

export const buttonVariants = cva(
  `inline-flex items-center justify-center whitespace-nowrap border-solid transition-all disabled:pointer-events-none [&_svg]:pointer-events-none [&_svg]:shrink-0 outline-none active:not-aria-[haspopup]:translate-y-px shrink-0 select-none ${tokenStyles.root} ${styles.button} ${styles.button}`,
  {
    variants: {
      variant: {
        default: styles.default,
        destructive: `${styles.destructive} ${styles.buttonDestructive}`,
        outline: styles.outline,
        secondary: styles.secondary,
        ghost: styles.ghost,
        link: `${styles.link} underline-offset-4 hover:underline`,
        icon: styles.icon,
        // Tailwind shadow composes with the focus ring; a module box-shadow would be replaced by it
        dashed: `${styles.dashed} border-dashed ${styles.buttonDashed}`,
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
