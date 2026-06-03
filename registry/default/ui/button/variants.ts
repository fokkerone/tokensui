import { cva } from 'class-variance-authority'
import styles from './button.module.css'
import './button.css'
import { tokens } from '@/lib/utils'
import { buttonSizes, buttonIconSizes } from './tokens'

export const buttonVariants = cva(
  `focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20
  dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:aria-invalid:border-destructive/50
  border border-transparent bg-clip-padding font-medium focus-visible:ring-[3px] aria-invalid:ring-[3px]
  inline-flex items-center justify-center whitespace-nowrap transition-all
  disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none
  shrink-0 [&_svg]:shrink-0 outline-none group/button select-none ${styles.root}`,
  {
    variants: {
      // ── Colour variants ──────────────────────────────────────────────────
      variant: {
        default:
          'bg-button-brand dark:bg-primary/40 dark:hover:text-background dark:hover:bg-primary text-primary-foreground dark:text-primary hover:bg-primary/80',
        outline:
          'border-border bg-transparent hover:bg-input/50 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground',
        dashed:
          'border-border border-dashed bg-transparent hover:bg-input/50 hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground',
        icon:    'bg-transparent hover:bg-transparent hover:[&_svg]:text-foreground aria-expanded:transparent',
        secondary:
          'bg-secondary text-secondary-foreground hover:bg-secondary/80 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground',
        ghost:
          'hover:bg-muted hover:text-foreground dark:hover:bg-muted/50 aria-expanded:bg-muted aria-expanded:text-foreground',
        destructive:
          'bg-destructive dark:bg-destructive/60 hover:bg-destructive/20 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40 text-destructive-foreground focus-visible:border-destructive/40 dark:hover:bg-destructive/30',
        link: 'text-primary underline-offset-4 hover:underline',
      },

      // ── Shape ────────────────────────────────────────────────────────────
      shape: {
        squared: 'rounded-none',
        rounded: '',
        round:   'rounded-full',
      },

      // ── Size — uses CSS-var token maps ───────────────────────────────────
      size: {
        xs:       tokens(buttonSizes, 'xs'),
        sm:       tokens(buttonSizes, 'sm'),
        md:       tokens(buttonSizes, 'md'),
        lg:       tokens(buttonSizes, 'lg'),
        xl:       tokens(buttonSizes, 'xl'),
        icon:     tokens(buttonIconSizes, 'md'),
        'icon-xs': tokens(buttonIconSizes, 'xs'),
        'icon-sm': tokens(buttonIconSizes, 'sm'),
        'icon-lg': tokens(buttonIconSizes, 'lg'),
        'icon-xl': tokens(buttonIconSizes, 'xl'),
      },
    },

    defaultVariants: {
      variant: 'default',
      size:    'md',
      shape:   'rounded',
    },
  },
)
