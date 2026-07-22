import { cva } from 'class-variance-authority'

const scrollAreaScrollbarVariants = cva(
  `flex touch-none p-(--scroll-area-padding) select-none`,
  {
    variants: {
      orientation: {
        vertical:   'h-full w-(--scroll-area-size) border-l border-l-transparent',
        horizontal: 'h-(--scroll-area-size) flex-col border-t border-t-transparent',
      },
    },
    defaultVariants: {
      orientation: 'vertical',
    },
  },
)

const scrollAreaThumbVariants = cva(
  `bg-border relative flex-1 rounded-(--scroll-area-thumb-radius)`,
)

export { scrollAreaScrollbarVariants, scrollAreaThumbVariants }
