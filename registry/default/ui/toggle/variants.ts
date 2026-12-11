import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

const toggleVariants = cva(
  `cursor-pointer inline-flex items-center justify-center shrink-0 font-medium rounded-(--c-toggle-radius)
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
        outline: 'border-(length:--c-toggle-border-width) border-input bg-transparent hover:bg-accent hover:text-accent-foreground',
      },
      size: {
        sm: 'h-(--c-toggle-height-sm) min-w-(--c-toggle-min-width-sm) px-(--c-toggle-px-sm) gap-(--c-toggle-gap-sm) text-(length:--c-toggle-text-sm) leading-4 [&_svg]:size-(--c-toggle-icon-size-sm)',
        md: 'h-(--c-toggle-height-md) min-w-(--c-toggle-min-width-md) px-(--c-toggle-px-md) gap-(--c-toggle-gap-md) text-(length:--c-toggle-text-md) leading-5 [&_svg]:size-(--c-toggle-icon-size-md)',
        lg: 'h-(--c-toggle-height-lg) min-w-(--c-toggle-min-width-lg) px-(--c-toggle-px-lg) gap-(--c-toggle-gap-lg) text-(length:--c-toggle-text-lg) leading-5 [&_svg]:size-(--c-toggle-icon-size-lg)',
      },
    },
    defaultVariants: {
      variant: 'default',
      size:    'md',
    },
  },
)

export { toggleVariants }
