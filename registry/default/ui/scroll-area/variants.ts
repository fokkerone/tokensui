import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './scroll-area.module.css'

const scrollAreaScrollbarVariants = cva(
  `flex touch-none select-none ${styles.root} ${local.scrollbar}`,
  {
    variants: {
      orientation: {
        vertical:   `h-full border-l ${local.scrollbarOrientationVertical}`,
        horizontal: `flex-col border-t ${local.scrollbarOrientationHorizontal}`,
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  },
)

const scrollAreaThumbVariants = cva(
  `relative flex-1 ${styles.root} ${local.thumb}`,
)

export { scrollAreaScrollbarVariants, scrollAreaThumbVariants }
