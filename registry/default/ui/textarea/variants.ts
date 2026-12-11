import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

const textareaVariants = cva(
  `w-full bg-background border-(length:--c-textarea-border-width) border-input rounded-(--c-textarea-radius) shadow-xs shadow-black/5 transition-[color,box-shadow]
  text-foreground placeholder:text-muted-foreground/80 focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px]
  focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 [[readonly]]:opacity-70
  aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20 ${styles.root}`,
  {
    variants: {
      variant: {
        sm: 'px-(--c-textarea-px-sm) py-(--c-textarea-py-sm) text-(length:--c-textarea-text-sm) leading-4',
        md: 'px-(--c-textarea-px-md) py-(--c-textarea-py-md) text-(length:--c-textarea-text-md) leading-5',
        lg: 'px-(--c-textarea-px-lg) py-(--c-textarea-py-lg) text-(length:--c-textarea-text-lg) leading-5',
      },
    },
    defaultVariants: {
      variant: 'md',
    },
  },
)

export { textareaVariants }
