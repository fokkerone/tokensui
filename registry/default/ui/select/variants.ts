import { cva } from 'class-variance-authority'
import { tokens } from '@/lib/utils'
import { selectSizes } from './tokens'
import styles from './tokens.module.css'

const selectTriggerVariants = cva(
  `flex bg-background w-full items-center justify-between outline-none border border-input shadow-xs shadow-black/5 transition-shadow
  text-foreground data-placeholder:text-muted-foreground focus-visible:border-ring focus-visible:outline-none focus-visible:ring-[3px]
  focus-visible:ring-ring/30 disabled:cursor-not-allowed disabled:opacity-50 [&>span]:line-clamp-1
  aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
  in-data-[invalid=true]:border-destructive/60 in-data-[invalid=true]:ring-destructive/10 dark:in-data-[invalid=true]:border-destructive dark:in-data-[invalid=true]:ring-destructive/20 ${styles.root}`,
  {
    variants: {
      size: {
        xs: tokens(selectSizes, 'xs'),
        sm: tokens(selectSizes, 'sm'),
        md: tokens(selectSizes, 'md'),
        lg: tokens(selectSizes, 'lg'),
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
