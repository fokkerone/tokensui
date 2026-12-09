import { cva } from 'class-variance-authority'
import { tokens } from '@/lib/utils'
import { buttonSizes, buttonIconSizes } from './tokens'
import styles from './tokens.module.css'

export const buttonVariants = cva(
  `inline-flex items-center justify-center whitespace-nowrap font-medium
   transition-all disabled:pointer-events-none disabled:opacity-50
   [&_svg]:pointer-events-none [&_svg:not([class*="size-"])]:size-4 [&_svg]:shrink-0
   focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
   shrink-0 select-none ${styles.root}`,
  {
    variants: {
      variant: {
        default:
          'bg-primary text-primary-foreground shadow-xs hover:bg-primary/90',
        destructive:
          'bg-destructive text-destructive-foreground shadow-xs hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:focus-visible:ring-destructive/40',
        outline:
          'border border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground',
        secondary:
          'bg-secondary text-secondary-foreground shadow-xs hover:bg-secondary/80',
        ghost:
          'hover:bg-accent hover:text-accent-foreground',
        link:
          'text-primary underline-offset-4 hover:underline',
        icon:
          'hover:bg-accent hover:text-accent-foreground',
        dashed:
          'border border-dashed border-input bg-background shadow-xs hover:bg-accent hover:text-accent-foreground',
      },

      size: {
        xs:        tokens(buttonSizes, 'xs'),
        sm:        tokens(buttonSizes, 'sm'),
        md:        tokens(buttonSizes, 'md'),
        lg:        tokens(buttonSizes, 'lg'),
        xl:        tokens(buttonSizes, 'xl'),
        icon:      tokens(buttonIconSizes, 'md'),
        'icon-xs': tokens(buttonIconSizes, 'xs'),
        'icon-sm': tokens(buttonIconSizes, 'sm'),
        'icon-lg': tokens(buttonIconSizes, 'lg'),
        'icon-xl': tokens(buttonIconSizes, 'xl'),
      },

      shape: {
        squared: 'rounded-none',
        rounded: '',
        round:   'rounded-full',
      },
    },

    defaultVariants: {
      variant: 'default',
      size:    'md',
      shape:   'rounded',
    },
  },
)
