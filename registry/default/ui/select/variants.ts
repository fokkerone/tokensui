import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

const selectTriggerVariants = cva(
  `flex bg-background w-full items-center justify-between outline-none border-(length:--c-select-border-width) border-input rounded-(--c-select-radius) shadow-xs shadow-black/5 transition-shadow
  text-foreground data-placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px]
  focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1
  aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
  in-data-[invalid=true]:border-destructive/60 in-data-[invalid=true]:ring-destructive/10 dark:in-data-[invalid=true]:border-destructive dark:in-data-[invalid=true]:ring-destructive/20 ${styles.root}`,
  {
    variants: {
      size: {
        xs: 'h-(--c-select-height-xs) px-(--c-select-px-xs) gap-(--c-select-gap-xs) text-(length:--c-select-text-xs) leading-4',
        sm: 'h-(--c-select-height-sm) px-(--c-select-px-sm) gap-(--c-select-gap-sm) text-(length:--c-select-text-sm) leading-4',
        md: 'h-(--c-select-height-md) px-(--c-select-px-md) gap-(--c-select-gap-md) text-(length:--c-select-text-md) leading-5',
        lg: 'h-(--c-select-height-lg) px-(--c-select-px-lg) gap-(--c-select-gap-lg) text-(length:--c-select-text-lg) leading-5',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

const selectSeparatorVariants = cva(`bg-border pointer-events-none -mx-1 my-1 h-px`)

const selectScrollUpButtonVariants = cva(
  `w-full bg-popover z-51 text-center cursor-default
  h-6 flex items-center justify-center text-md border
  data-[direction=up]:border-b-0 data-[direction=down]:border-t-0
  data-[direction=up]:rounded-t-md data-[direction=down]:rounded-b-md
  before:content-[''] before:absolute before:w-full before:h-full before:left-0
  data-[direction=up]:before:top-full data-[direction=down]:bottom-0 data-[direction=down]:before:-bottom-full`,
)

export { selectTriggerVariants, selectSeparatorVariants, selectScrollUpButtonVariants }
