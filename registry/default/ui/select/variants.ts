import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './select.module.css'

const selectTriggerVariants = cva(
  `flex w-fit items-center justify-between py-2 whitespace-nowrap transition-[color,box-shadow] outline-none disabled:cursor-not-allowed disabled:opacity-50 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 ${styles.root} ${local.trigger}`,
  {
    variants: {
      size: {
        sm: `leading-5 ${local.triggerSizeSm}`,
        md: `leading-5 ${local.triggerSizeMd}`,
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

const selectSeparatorVariants = cva(`pointer-events-none -mx-1 my-1 h-px ${styles.root} ${local.separator}`)

const selectScrollUpButtonVariants = cva(
  `w-full z-51 text-center cursor-default h-6 flex items-center justify-center text-md border data-[direction=up]:border-b-0 data-[direction=down]:border-t-0 data-[direction=up]:rounded-t-md data-[direction=down]:rounded-b-md before:content-[''] before:absolute before:w-full before:h-full before:left-0 data-[direction=up]:before:top-full data-[direction=down]:bottom-0 data-[direction=down]:before:-bottom-full ${styles.root} ${local.scrollUpButton}`,
)

export { selectTriggerVariants, selectSeparatorVariants, selectScrollUpButtonVariants }
