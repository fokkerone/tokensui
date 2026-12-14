import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './carousel.module.css'

const carouselContentVariants = cva(`flex ${styles.root}`, {
  variants: {
    orientation: {
      horizontal: local.contentOrientationHorizontal,
      vertical:   `flex-col ${local.contentOrientationVertical}`,
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

const carouselItemVariants = cva(`min-w-0 shrink-0 grow-0 basis-full ${styles.root}`, {
  variants: {
    orientation: {
      horizontal: local.itemOrientationHorizontal,
      vertical:   local.itemOrientationVertical,
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

const carouselPreviousVariants = cva(
  `absolute touch-manipulation ${styles.root} ${local.previous}`,
  {
    variants: {
      orientation: {
        horizontal: `top-1/2 -translate-y-1/2 ${local.previousOrientationHorizontal}`,
        vertical:   `left-1/2 -translate-x-1/2 rotate-90 ${local.previousOrientationVertical}`,
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
)

const carouselNextVariants = cva(
  `absolute touch-manipulation ${styles.root} ${local.next}`,
  {
    variants: {
      orientation: {
        horizontal: `top-1/2 -translate-y-1/2 ${local.nextOrientationHorizontal}`,
        vertical:   `left-1/2 -translate-x-1/2 rotate-90 ${local.nextOrientationVertical}`,
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
)

export {
  carouselContentVariants,
  carouselItemVariants,
  carouselPreviousVariants,
  carouselNextVariants,
}
