import { cva } from 'class-variance-authority'
import { tokens } from '@/lib/utils'
import { textareaSizes } from './tokens'
import styles from './tokens.module.css'

const textareaVariants = cva(
  `w-full bg-background border border-input shadow-xs shadow-black/5 transition-[color,box-shadow]
  text-foreground placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px]
  focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 [[readonly]]:opacity-70
  aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20 ${styles.root}`,
  {
    variants: {
      variant: {
        sm: tokens(textareaSizes, 'sm'),
        md: tokens(textareaSizes, 'md'),
        lg: tokens(textareaSizes, 'lg'),
      },
    },
    defaultVariants: {
      variant: 'md',
    },
  },
)

export { textareaVariants }
