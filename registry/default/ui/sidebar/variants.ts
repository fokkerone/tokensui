import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './sidebar.module.css'

// Provider wrapper
export const sidebarWrapperVariants = cva(
  `group/sidebar-wrapper flex min-h-svh w-full ${styles.root} ${local.wrapper}`,
)

// Sidebar — collapsible="none"
export const sidebarNoneVariants = cva(
  `flex h-full w-(--sidebar-width) flex-col ${styles.root} ${local.none}`,
)

// Sidebar — mobile Sheet content
export const sidebarMobileVariants = cva(
  `w-(--sidebar-width) p-0 [&>button]:hidden ${styles.root} ${local.mobile}`,
)

// Sidebar — desktop gap element
export const sidebarGapVariants = cva(
  `transition-[width] duration-200 ease-linear relative w-(--sidebar-width) group-data-[collapsible=offcanvas]:w-0 group-data-[side=right]:rotate-180 ${styles.root} ${local.gap}`,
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
  `group-data-[variant=floating]:rounded-lg flex size-full flex-col ${styles.root} ${local.inner}`,
)

// Sidebar rail
export const sidebarRailVariants = cva(
  `z-20 hidden transition-all ease-linear group-data-[side=left]:-right-4 sm:flex ltr:-translate-x-1/2 rtl:-translate-x-1/2 in-data-[side=left]:cursor-w-resize in-data-[side=right]:cursor-e-resize [[data-side=left][data-state=collapsed]_&]:cursor-e-resize [[data-side=right][data-state=collapsed]_&]:cursor-w-resize group-data-[collapsible=offcanvas]:translate-x-0 [[data-side=left][data-collapsible=offcanvas]_&]:-right-2 [[data-side=right][data-collapsible=offcanvas]_&]:-left-2 ${styles.root} ${local.rail}`,
)

// Sidebar inset (main)
export const sidebarInsetVariants = cva(
  `md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2 relative flex w-full flex-1 flex-col ${styles.root} ${local.inset}`,
)

// Sidebar input
export const sidebarInputVariants = cva(`w-full shadow-none ${styles.root} ${local.input}`)

// Sidebar header / footer
export const sidebarHeaderVariants = cva(`flex flex-col ${local.header}`)
export const sidebarFooterVariants = cva(`flex flex-col ${local.footer}`)

// Sidebar separator
export const sidebarSeparatorVariants = cva(`w-auto ${styles.root} ${local.separator}`)

// Sidebar content
export const sidebarContentVariants = cva(
  'no-scrollbar gap-0 flex min-h-0 flex-1 flex-col overflow-auto group-data-[collapsible=icon]:overflow-hidden',
)

// Sidebar group
export const sidebarGroupVariants = cva(`relative flex w-full min-w-0 flex-col ${local.group}`)

export const sidebarGroupLabelVariants = cva(
  `text-xs font-medium transition-[margin,opacity] duration-200 ease-linear group-data-[collapsible=icon]:opacity-0 focus-visible:ring-2 flex shrink-0 items-center outline-hidden [&>svg]:shrink-0 ${styles.root} ${local.groupLabel}`,
)

export const sidebarGroupActionVariants = cva(
  `absolute top-3.5 right-3 rounded-md p-0 focus-visible:ring-2 flex aspect-square items-center justify-center outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 md:after:hidden [&>svg]:shrink-0 ${styles.root} ${local.groupAction}`,
)

export const sidebarGroupContentVariants = cva('text-sm w-full')

// Sidebar menu
export const sidebarMenuVariants = cva('gap-0 flex w-full min-w-0 flex-col')
export const sidebarMenuItemVariants = cva('group/menu-item relative')

// Sidebar menu button — Base UI implementation
// (base string includes `data-active:bg-sidebar-accent`; outline includes `bg-background`)
export const sidebarMenuButtonVariants = cva(
  `text-left text-sm transition-[width,height,padding] focus-visible:ring-2 data-active:font-medium peer/menu-button flex items-center overflow-hidden outline-hidden group/menu-button disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&_svg]:shrink-0 ${local.menuButton}`,
  {
    variants: {
      variant: {
        default: local.menuButtonDefault,
        outline:
          `shadow-[0_0_0_1px_hsl(var(--sidebar-border))] hover:shadow-[0_0_0_1px_hsl(var(--sidebar-accent))] ${styles.root} ${local.menuButtonOutline}`,
        primary: local.menuButtonPrimary,
      },
      size: {
        md: `text-sm ${local.menuButtonSizeMd}`,
        sm: `text-xs ${local.menuButtonSizeSm}`,
        lg: `text-sm group-data-[collapsible=icon]:p-0! ${local.menuButtonSizeLg}`,
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
    },
  },
)

// Sidebar menu action
export const sidebarMenuActionVariants = cva(
  `absolute top-1.5 right-1 aspect-square rounded-md p-0 peer-data-[size=md]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 focus-visible:ring-2 flex items-center justify-center outline-hidden transition-transform group-data-[collapsible=icon]:hidden after:absolute after:-inset-2 md:after:hidden [&>svg]:shrink-0 ${local.menuAction}`,
  {
    variants: {
      showOnHover: {
        true: `group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 aria-expanded:opacity-100 md:opacity-0 ${styles.root} ${local.menuActionShowOnHoverTrue}`,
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
  `pointer-events-none absolute right-1 h-5 min-w-5 rounded-md px-1 text-xs font-medium peer-data-[size=md]/menu-button:top-1.5 peer-data-[size=lg]/menu-button:top-2.5 peer-data-[size=sm]/menu-button:top-1 flex items-center justify-center tabular-nums select-none group-data-[collapsible=icon]:hidden ${styles.root} ${local.menuBadge}`,
)

// Sidebar menu skeleton (wrapper)
export const sidebarMenuSkeletonVariants = cva(`flex items-center ${local.menuSkeleton}`)

// Sidebar menu sub
export const sidebarMenuSubVariants = cva(
  `mx-3.5 translate-x-px gap-1 border-l px-2.5 py-0.5 group-data-[collapsible=icon]:hidden flex min-w-0 flex-col ${styles.root} ${local.menuSub}`,
)

export const sidebarMenuSubItemVariants = cva('group/menu-sub-item relative')

export const sidebarMenuSubButtonVariants = cva(
  `focus-visible:ring-2 data-[size=md]:text-sm data-[size=sm]:text-xs flex min-w-0 -translate-x-px items-center overflow-hidden outline-hidden group-data-[collapsible=icon]:hidden disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 [&>span:last-child]:truncate [&>svg]:shrink-0 ${styles.root} ${local.menuSubButton}`,
)
