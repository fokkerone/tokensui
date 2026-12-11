import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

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
      default: 'border-b border-border',
      outline: 'border border-border rounded-(--c-accordion-radius) px-(--c-accordion-px)',
      solid:   'rounded-(--c-accordion-radius) bg-accent/70 px-(--c-accordion-px)',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

const accordionTriggerVariants = cva(
  `flex flex-1 items-center justify-between py-(--c-accordion-py) gap-(--c-accordion-gap) text-foreground font-medium transition-all
  [&[data-state=open]>svg]:rotate-180
  [&[data-panel-open]>svg]:rotate-180
  cursor-pointer ${styles.root}`,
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
  `overflow-hidden text-sm text-accent-foreground h-[var(--accordion-panel-height)]
  transition-[height] data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down
  ease-out data-[ending-style]:h-0 data-[starting-style]:h-0`,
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
