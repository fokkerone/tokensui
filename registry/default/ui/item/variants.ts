import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

/**
 * Item variants — shared between the Base UI (`base.tsx`) and Radix
 * (`radix.tsx`) implementations.
 *
 * Item is a low-level building block: only the shell spacing (px/py/gap) and
 * corner radius are tokenised. Media/icon sizing stays intrinsic.
 */

const itemVariants = cva(
  `[a]:hover:bg-muted rounded-(--c-item-radius) border text-sm w-full group/item focus-visible:border-ring focus-visible:ring-ring/50 flex items-center flex-wrap outline-none transition-colors duration-100 focus-visible:ring-[3px] [a]:transition-colors ${styles.root}`,
  {
    variants: {
      variant: {
        default: 'border-transparent',
        outline: 'border-border',
        muted: 'bg-muted/50 border-transparent',
      },
      size: {
        default: 'gap-(--c-item-gap-default) px-(--c-item-px-default) py-(--c-item-py-default)',
        sm: 'gap-(--c-item-gap-default) px-(--c-item-px-default) py-(--c-item-py-default)',
        xs: 'gap-(--c-item-gap-xs) px-(--c-item-px-xs) py-(--c-item-py-xs) in-data-[slot=dropdown-menu-content]:p-0',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

const itemMediaVariants = cva(
  "gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start flex shrink-0 items-center justify-center [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: 'bg-transparent',
        icon: "[&_svg:not([class*='size-'])]:size-4",
        image:
          'size-10 overflow-hidden rounded-sm group-data-[size=sm]/item:size-8 group-data-[size=xs]/item:size-6 [&_img]:size-full [&_img]:object-cover',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export { itemVariants, itemMediaVariants }
