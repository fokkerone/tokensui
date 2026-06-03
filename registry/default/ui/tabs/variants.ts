import { cva } from 'class-variance-authority'
import { tokens } from '@/lib/utils'
import { tabsTriggerSizes } from './tokens'

// ── Tabs List ─────────────────────────────────────────────────────────────────

export const tabsListVariants = cva('flex items-center shrink-0', {
  variants: {
    variant: {
      default: 'bg-accent',
      button:  '',
      line:    'border-b border-border',
    },
    shape: {
      default: '',
      pill:    '',
    },
    size: {
      xs: 'gap-(--tabs-gap-xs)',
      sm: 'gap-(--tabs-gap-sm)',
      md: 'gap-(--tabs-gap-md)',
      lg: 'gap-(--tabs-gap-lg)',
    },
  },
  compoundVariants: [
    // Default variant — add container padding
    { variant: 'default', size: 'xs', className: 'p-[--tabs-list-p-xs]' },
    { variant: 'default', size: 'sm', className: 'p-[--tabs-list-p-sm]' },
    { variant: 'default', size: 'md', className: 'p-[--tabs-list-p-md]' },
    { variant: 'default', size: 'lg', className: 'p-[--tabs-list-p-lg]' },
    // Rounded container
    { variant: 'default', shape: 'default', size: 'xs', className: 'rounded-(--tabs-radius)' },
    { variant: 'default', shape: 'default', size: 'sm', className: 'rounded-(--tabs-radius)' },
    { variant: 'default', shape: 'default', size: 'md', className: 'rounded-(--tabs-radius)' },
    { variant: 'default', shape: 'default', size: 'lg', className: 'rounded-(--tabs-radius)' },
    // Line — wider gaps
    { variant: 'line', size: 'xs', className: 'gap-4' },
    { variant: 'line', size: 'sm', className: 'gap-4' },
    { variant: 'line', size: 'md', className: 'gap-8' },
    { variant: 'line', size: 'lg', className: 'gap-9' },
    // Pill shape
    { variant: 'default', shape: 'pill', className: 'rounded-full [&_[role=tab]]:rounded-full' },
    { variant: 'button',  shape: 'pill', className: 'rounded-full **:[[role=tab]]:rounded-full' },
  ],
  defaultVariants: {
    variant: 'default',
    size:    'md',
  },
})

// ── Tabs Trigger ──────────────────────────────────────────────────────────────

export const tabsTriggerVariants = cva(
  `shrink-0 cursor-pointer whitespace-nowrap inline-flex justify-center items-center font-medium
  ring-offset-background transition-colors focus-visible:outline-hidden focus-visible:ring-2
  focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50
  data-disabled:pointer-events-none data-disabled:opacity-50
  [&_svg]:shrink-0 [&_svg]:text-muted-foreground [&:hover_svg]:text-primary [&[data-selected]_svg]:text-primary`,
  {
    variants: {
      variant: {
        default: 'text-muted-foreground hover:text-foreground data-selected:text-foreground aria-selected:bg-background aria-[selected]:shadow-xs data-[selected]:shadow-black/5',
        button:  'focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 text-accent-foreground hover:text-foreground data-[selected]:text-foreground',
        line:    'border-b-2 text-muted-foreground border-transparent aria-selected:border-primary hover:text-primary data-[selected]:text-primary data-[selected]:border-primary',
      },
      size: {
        xs: tokens(tabsTriggerSizes, 'xs'),
        sm: tokens(tabsTriggerSizes, 'sm'),
        md: tokens(tabsTriggerSizes, 'md'),
        lg: tokens(tabsTriggerSizes, 'lg'),
      },
    },
    compoundVariants: [
      // Default — add px/py/radius
      { variant: 'default', size: 'xs', className: 'rounded-(--tabs-radius)' },
      { variant: 'default', size: 'sm', className: 'rounded-(--tabs-radius)' },
      { variant: 'default', size: 'md', className: 'rounded-(--tabs-radius)' },
      { variant: 'default', size: 'lg', className: 'rounded-(--tabs-radius)' },
      // Button — add radius
      { variant: 'button', size: 'xs', className: 'rounded-(--tabs-radius)' },
      { variant: 'button', size: 'sm', className: 'rounded-(--tabs-radius)' },
      { variant: 'button', size: 'md', className: 'rounded-(--tabs-radius)' },
      { variant: 'button', size: 'lg', className: 'rounded-(--tabs-radius)' },
    ],
    defaultVariants: {
      variant: 'default',
      size:    'md',
    },
  },
)
