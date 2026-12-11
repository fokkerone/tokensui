import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

const scrollAreaScrollbarVariants = cva(
  `flex touch-none p-(--c-scroll-area-padding) select-none ${styles.root}`,
  {
    variants: {
      orientation: {
        vertical:   'h-full w-(--c-scroll-area-size) border-l border-l-transparent',
        horizontal: 'h-(--c-scroll-area-size) flex-col border-t border-t-transparent',
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  },
)

const scrollAreaThumbVariants = cva(
  `bg-border relative flex-1 rounded-(--c-scroll-area-thumb-radius) ${styles.root}`,
)

export { scrollAreaScrollbarVariants, scrollAreaThumbVariants }
