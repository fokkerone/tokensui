import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

const carouselContentVariants = cva(`flex ${styles.root}`, {
  variants: {
    orientation: {
      horizontal: '-ml-(--c-carousel-gap)',
      vertical:   '-mt-(--c-carousel-gap) flex-col',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

const carouselItemVariants = cva(`min-w-0 shrink-0 grow-0 basis-full ${styles.root}`, {
  variants: {
    orientation: {
      horizontal: 'pl-(--c-carousel-gap)',
      vertical:   'pt-(--c-carousel-gap)',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

const carouselPreviousVariants = cva(
  `rounded-(--c-carousel-nav-radius) absolute touch-manipulation ${styles.root}`,
  {
    variants: {
      orientation: {
        horizontal: 'top-1/2 -left-(--c-carousel-nav-offset) -translate-y-1/2',
        vertical:   '-top-(--c-carousel-nav-offset) left-1/2 -translate-x-1/2 rotate-90',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
)

const carouselNextVariants = cva(
  `rounded-(--c-carousel-nav-radius) absolute touch-manipulation ${styles.root}`,
  {
    variants: {
      orientation: {
        horizontal: 'top-1/2 -right-(--c-carousel-nav-offset) -translate-y-1/2',
        vertical:   '-bottom-(--c-carousel-nav-offset) left-1/2 -translate-x-1/2 rotate-90',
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
