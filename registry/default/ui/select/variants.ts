import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

const selectTriggerVariants = cva(
  `border-input data-[placeholder]:text-muted-foreground [&_svg:not([class*='text-'])]:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50
  aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 dark:hover:bg-input/50
  flex w-fit items-center justify-between rounded-(--c-select-radius) border-(length:--c-select-border-width) bg-transparent py-2 whitespace-nowrap
  shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50
  *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2
  [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${styles.root}`,
  {
    variants: {
      size: {
        sm: 'h-(--c-select-height-sm) px-(--c-select-px-sm) gap-(--c-select-gap-sm) text-(length:--c-select-text-sm) leading-5',
        md: 'h-(--c-select-height-md) px-(--c-select-px-md) gap-(--c-select-gap-md) text-(length:--c-select-text-md) leading-5',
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
