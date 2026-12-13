import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './item.module.css'

/**
 * Item variants — shared between the Base UI (`base.tsx`) and Radix
 * (`radix.tsx`) implementations.
 *
 * Item is a low-level building block: only the shell spacing (px/py/gap) and
 * corner radius are tokenised. Media/icon sizing stays intrinsic.
 */

const itemVariants = cva(
  `border text-sm w-full group/item flex items-center flex-wrap outline-none transition-colors duration-100 [a]:transition-colors ${styles.root} ${local.item}`,
  {
    variants: {
      variant: {
        default: local.itemDefault,
        outline: local.itemOutline,
        muted: local.itemMuted,
      },
      size: {
        md: local.itemSizeMd,
        sm: local.itemSizeSm,
        xs: `in-data-[slot=dropdown-menu-content]:p-0 ${local.itemSizeXs}`,
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
)

const itemMediaVariants = cva(
  "gap-2 group-has-data-[slot=item-description]/item:translate-y-0.5 group-has-data-[slot=item-description]/item:self-start flex shrink-0 items-center justify-center [&_svg]:pointer-events-none",
  {
    variants: {
      variant: {
        default: `${styles.root} ${local.mediaDefault}`,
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
