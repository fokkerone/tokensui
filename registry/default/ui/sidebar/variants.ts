import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

// Provider wrapper
export const sidebarWrapperVariants = cva(
  `group/sidebar-wrapper has-data-[variant=inset]:bg-sidebar flex min-h-svh w-full ${styles.root}`,
)

// Sidebar — collapsible="none"
export const sidebarNoneVariants = cva(
  `bg-sidebar text-sidebar-foreground flex h-full w-(--sidebar-width) flex-col ${styles.root}`,
)

// Sidebar — mobile Sheet content
export const sidebarMobileVariants = cva(
  `bg-sidebar text-sidebar-foreground w-(--sidebar-width) p-0 [&>button]:hidden ${styles.root}`,
)

// Sidebar — desktop gap element
export const sidebarGapVariants = cva(
  `transition-[width] duration-200 ease-linear relative w-(--sidebar-width) bg-transparent
   group-data-[collapsible=offcanvas]:w-0
   group-data-[side=right]:rotate-180 ${styles.root}`,
  {
    variants: {
      floating: {
        true: 'group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]',
        false: 'group-data-[collapsible=icon]:w-(--sidebar-width-icon)',
      },
    },
    defaultVariants: {
      floating: false,
    },
  },
)

// Sidebar — desktop fixed container
export const sidebarContainerVariants = cva(
  `fixed inset-y-0 z-10 hidden h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear
   data-[side=left]:left-0 data-[side=left]:group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]
   data-[side=right]:right-0 data-[side=right]:group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)] md:flex ${styles.root}`,
  {
    variants: {
      floating: {
        true: 'p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]',
        false:
          'group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l',
      },
    },
    defaultVariants: {
      floating: false,
    },
  },
)

// Sidebar — inner surface
export const sidebarInnerVariants = cva(
  'bg-sidebar group-data-[variant=floating]:ring-sidebar-border group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:shadow-sm group-data-[variant=floating]:ring-1 flex size-full flex-col',
)

// Sidebar rail
export const sidebarRailVariants = cva(
  `hover:after:bg-sidebar-border absolute inset-y-0 z-20 hidden w-4 transition-all ease-linear group-data-[side=left]:-right-4 group-data-[side=right]:left-0 after:absolute after:inset-y-0 after:start-1/2 after:w-[2px] sm:flex ltr:-translate-x-1/2 rtl:-translate-x-1/2
   in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize
   [[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize
   hover:group-data-[collapsible=offcanvas]:bg-sidebar group-data-[collapsible=offcanvas]:translate-x-0 group-data-[collapsible=offcanvas]:after:left-full
   [[data-side=left][data-collapsible=offcanvas]_&]:-right-2
   [[data-side=right][data-collapsible=offcanvas]_&]:-left-2`,
)

// Sidebar inset (main)
export const sidebarInsetVariants = cva(
  'bg-background md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2 relative flex w-full flex-1 flex-col',
)

// Sidebar input
export const sidebarInputVariants = cva('bg-background h-(--c-sidebar-button-height) w-full shadow-none')

// Sidebar header / footer
export const sidebarHeaderVariants = cva('gap-(--c-sidebar-gap) px-(--c-sidebar-px) py-(--c-sidebar-py) flex flex-col')
export const sidebarFooterVariants = cva('gap-(--c-sidebar-gap) px-(--c-sidebar-px) py-(--c-sidebar-py) flex flex-col')

// Sidebar separator
export const sidebarSeparatorVariants = cva('bg-sidebar-border mx-(--c-sidebar-px) w-auto')

// Sidebar content
export const sidebarContentVariants = cva(
  'no-scrollbar gap-0 flex min-h-0 flex-1 flex-col overflow-auto group-data-[collapsible=icon]:overflow-hidden',
)

// Sidebar group
export const sidebarGroupVariants = cva('px-(--c-sidebar-px) py-(--c-sidebar-py) relative flex w-full min-w-0 flex-col')

export const sidebarGroupLabelVariants = cva(
  'text-sidebar-foreground/70 ring-sidebar-ring h-(--c-sidebar-button-height) rounded-(--c-sidebar-radius) px-(--c-sidebar-px) text-xs font-medium transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:-mt-(--c-sidebar-button-height) group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 [&>svg]:size-(--c-sidebar-icon-size) flex shrink-0 items-center outline-hidden [&>svg]:shrink-0',
)

export const sidebarGroupActionVariants = cva(
  'text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground absolute top-3.5 right-3 w-5 rounded-md p-0 focus-visible:ring-2 [&>svg]:size-(--c-sidebar-icon-size) flex aspect-square items-center justify-center outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 md:after:hidden [&>svg]:shrink-0',
)

export const sidebarGroupContentVariants = cva('text-sm w-full')

// Sidebar menu
export const sidebarMenuVariants = cva('gap-0 flex w-full min-w-0 flex-col')
export const sidebarMenuItemVariants = cva('group/menu-item relative')

// Sidebar menu button — Base UI implementation
// (base string includes `data-active:bg-sidebar-accent`; outline includes `bg-background`)
export const sidebarMenuButtonVariants = cva(
  'ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground data-open:hover:bg-sidebar-accent data-open:hover:text-sidebar-accent-foreground gap-(--c-sidebar-gap) rounded-(--c-sidebar-radius) p-(--c-sidebar-px) text-left text-sm transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-(--c-sidebar-button-height)! group-data-[collapsible=icon]:p-(--c-sidebar-px)! focus-visible:ring-2 data-active:font-medium peer/menu-button flex w-full items-center overflow-hidden outline-hidden group/menu-button disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&_svg]:size-(--c-sidebar-icon-size) [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
        outline:
          'bg-background hover:bg-sidebar-accent hover:text-sidebar-accent-foreground shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]',
      },
      size: {
        default: 'h-(--c-sidebar-button-height) text-sm',
        sm: 'h-(--c-sidebar-button-height-sm) text-xs',
        lg: 'h-(--c-sidebar-button-height-lg) text-sm group-data-[collapsible=icon]:p-0!',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

// Sidebar menu button — Radix implementation
// (base string omits `data-active:bg-sidebar-accent`; outline omits `bg-background`)
export const sidebarMenuButtonVariantsRadix = cva(
  'ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground data-active:text-sidebar-accent-foreground data-open:hover:bg-sidebar-accent data-open:hover:text-sidebar-accent-foreground gap-(--c-sidebar-gap) rounded-(--c-sidebar-radius) p-(--c-sidebar-px) text-left text-sm transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-(--c-sidebar-button-height)! group-data-[collapsible=icon]:p-(--c-sidebar-px)! focus-visible:ring-2 data-active:font-medium peer/menu-button flex w-full items-center overflow-hidden outline-hidden group/menu-button disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&_svg]:size-(--c-sidebar-icon-size) [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground',
        outline:
          'hover:bg-sidebar-accent hover:text-sidebar-accent-foreground shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))]',
      },
      size: {
        default: 'h-(--c-sidebar-button-height) text-sm',
        sm: 'h-(--c-sidebar-button-height-sm) text-xs',
        lg: 'h-(--c-sidebar-button-height-lg) text-sm group-data-[collapsible=icon]:p-0!',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  },
)

// Sidebar menu action
export const sidebarMenuActionVariants = cva(
  'text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground peer-hover/menu-button:text-sidebar-accent-foreground absolute top-1.5 right-1 aspect-square w-5 rounded-md p-0 peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 focus-visible:ring-2 [&>svg]:size-(--c-sidebar-icon-size) flex items-center justify-center outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 md:after:hidden [&>svg]:shrink-0',
  {
    variants: {
      showOnHover: {
        true: 'peer-data-active/menu-button:text-sidebar-accent-foreground group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 aria-expanded:opacity-100 md:opacity-0',
        false: '',
      },
    },
    defaultVariants: {
      showOnHover: false,
    },
  },
)

// Sidebar menu badge
export const sidebarMenuBadgeVariants = cva(
  'text-sidebar-foreground peer-hover/menu-button:text-sidebar-accent-foreground peer-data-active/menu-button:text-sidebar-accent-foreground pointer-events-none absolute right-1 h-5 min-w-5 rounded-md px-1 text-xs font-medium peer-data-[size=default]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 flex items-center justify-center tabular-nums select-none group-data-[collapsible=icon]:hidden',
)

// Sidebar menu skeleton (wrapper)
export const sidebarMenuSkeletonVariants = cva('h-(--c-sidebar-button-height) gap-(--c-sidebar-gap) rounded-(--c-sidebar-radius) px-(--c-sidebar-px) flex items-center')

// Sidebar menu sub
export const sidebarMenuSubVariants = cva(
  'border-sidebar-border mx-3.5 translate-x-px gap-1 border-l px-2.5 py-0.5 group-data-[collapsible=icon]:hidden flex min-w-0 flex-col',
)

export const sidebarMenuSubItemVariants = cva('group/menu-sub-item relative')

export const sidebarMenuSubButtonVariants = cva(
  'text-sidebar-foreground ring-sidebar-ring hover:bg-sidebar-accent hover:text-sidebar-accent-foreground active:bg-sidebar-accent active:text-sidebar-accent-foreground [&>svg]:text-sidebar-accent-foreground data-active:bg-sidebar-accent data-active:text-sidebar-accent-foreground h-(--c-sidebar-button-height-sm) gap-(--c-sidebar-gap) rounded-(--c-sidebar-radius) px-(--c-sidebar-px) focus-visible:ring-2 data-[size=md]:text-sm data-[size=sm]:text-xs [&>svg]:size-(--c-sidebar-icon-size) flex min-w-0 -translate-x-px items-center overflow-hidden outline-hidden group-data-[collapsible=icon]:hidden disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:shrink-0',
)
