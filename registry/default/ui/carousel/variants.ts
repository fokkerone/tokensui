import { cva } from 'class-variance-authority'

const carouselContentVariants = cva('flex', {
  variants: {
    orientation: {
      horizontal: '-ml-(--carousel-gap)',
      vertical:   '-mt-(--carousel-gap) flex-col',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

const carouselItemVariants = cva('min-w-0 shrink-0 grow-0 basis-full', {
  variants: {
    orientation: {
      horizontal: 'pl-(--carousel-gap)',
      vertical:   'pt-(--carousel-gap)',
    },
  },
  defaultVariants: {
    orientation: 'horizontal',
  },
})

const carouselPreviousVariants = cva(
  'rounded-(--carousel-nav-radius) absolute touch-manipulation',
  {
    variants: {
      orientation: {
        horizontal: 'top-1/2 -left-(--carousel-nav-offset) -translate-y-1/2',
        vertical:   '-top-(--carousel-nav-offset) left-1/2 -translate-x-1/2 rotate-90',
      },
    },
    defaultVariants: {
      orientation: 'horizontal',
    },
  },
)

const carouselNextVariants = cva(
  'rounded-(--carousel-nav-radius) absolute touch-manipulation',
  {
    variants: {
      orientation: {
        horizontal: 'top-1/2 -right-(--carousel-nav-offset) -translate-y-1/2',
        vertical:   '-bottom-(--carousel-nav-offset) left-1/2 -translate-x-1/2 rotate-90',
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
