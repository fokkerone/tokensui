import { cva } from 'class-variance-authority'
import { tokens } from '@/lib/utils'
import { toggleSizes } from './tokens'
import styles from './tokens.module.css'

const toggleVariants = cva(
  `cursor-pointer inline-flex items-center justify-center shrink-0 font-medium
  ring-offset-background transition-colors hover:bg-muted hover:text-muted-foreground
  focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring
  focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50
  data-[state=on]:bg-accent data-pressed:bg-accent
  data-[state=on]:text-accent-foreground data-pressed:text-accent-foreground
  [&_svg]:pointer-events-none [&_svg]:shrink-0 ${styles.root}`,
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        outline: 'border border-input bg-transparent hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        sm: tokens(toggleSizes, 'sm'),
        md: tokens(toggleSizes, 'md'),
        lg: tokens(toggleSizes, 'lg'),
      },
    },
    defaultVariants: {
      variant: 'default',
      size:    'md',
    },
  },
)

export { toggleVariants }
