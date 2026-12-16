import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './accordion.module.css'

// Variants
const accordionRootVariants = cva('', {
  variants: {
    variant: {
      default: '',
      outline: 'space-y-2',
      solid:   'space-y-2',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const accordionItemVariants = cva(styles.root, {
  variants: {
    variant: {
      default: `border-b ${local.itemDefault}`,
      outline: `border ${local.itemOutline}`,
      solid:   local.itemSolid,
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const accordionTriggerVariants = cva(
  `flex w-full flex-1 items-center justify-between text-start font-medium transition-all [&[data-state=open]>svg]:rotate-180 [&[data-panel-open]>svg]:rotate-180 cursor-pointer ${styles.root} ${local.trigger}`,
  {
    variants: {
      variant: {
        default: '',
        outline: '',
        solid:   '',
      },
      indicator: {
        arrow: '',
        plus:  '[&>svg>path:last-child]:origin-center [&>svg>path:last-child]:transition-all [&>svg>path:last-child]:duration-200 [&[data-state=open]>svg>path:last-child]:rotate-90 [&[data-state=open]>svg>path:last-child]:opacity-0 [&[data-state=open]>svg]:rotate-180',
        none:  '',
      },
    },
    defaultVariants: {
      variant:   'default',
      indicator: 'arrow',
    },
  },
)

const accordionContentVariants = cva(
  `overflow-hidden text-sm h-[var(--accordion-panel-height)] transition-[height] ease-out data-[ending-style]:h-0 data-[starting-style]:h-0 ${styles.root} ${local.content}`,
  {
    variants: {
      variant: {
        default: '',
        outline: '',
        solid:   '',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  },
)

export { accordionRootVariants, accordionItemVariants, accordionTriggerVariants, accordionContentVariants }
