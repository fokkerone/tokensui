import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

/**
 * Navigation Menu variants — Tier 3 token wiring.
 *
 * Base UI (`data-[popup-open]`, Positioner/Popup/Arrow) and Radix
 * (`data-[state=*]`, Content motion / Viewport / Indicator) expose different
 * primitive data-attributes and DOM structure, so sub-parts that diverge keep
 * a dedicated cva per implementation. Shared structural sub-parts (root, list,
 * item) use a single cva.
 *
 * Token vars are applied only where the token's resolved value equals the
 * current literal Tailwind value, to preserve the exact visual output. Where
 * the token diverges from the current value (e.g. trigger radius/text, radix
 * link radius) the literal is kept.
 */

// Shared structural sub-parts (identical across base + radix)
export const navigationMenuVariants = cva(
  'group/navigation-menu relative flex max-w-max flex-1 items-center justify-center',
)

export const navigationMenuListVariants = cva(
  'group flex flex-1 list-none items-center justify-center gap-1',
)

export const navigationMenuItemVariants = cva('relative')

// Trigger — Base UI (data-[popup-open], ring-[3px])
export const navigationMenuTriggerStyleBase = cva(
  `group inline-flex h-(--c-navigation-menu-trigger-height) w-max items-center justify-center rounded-(--c-navigation-menu-trigger-radius) bg-background px-(--c-navigation-menu-trigger-px) py-(--c-navigation-menu-trigger-py) text-(length:--c-navigation-menu-trigger-text) leading-5 font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground disabled:pointer-events-none disabled:opacity-50 data-[popup-open]:hover:bg-accent data-[popup-open]:text-accent-foreground data-[popup-open]:focus:bg-accent data-[popup-open]:bg-accent/50 focus-visible:ring-ring/50 outline-none transition-[color,box-shadow] focus-visible:ring-[3px] focus-visible:outline-1 ${styles.root}`,
)

// Link — Base UI
export const navigationMenuLinkBaseVariants = cva(
  `data-[active]:focus:bg-accent data-[active]:hover:bg-accent data-[active]:bg-accent/50 data-[active]:text-accent-foreground hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus-visible:ring-ring/50 [&_svg:not([class*='text-'])]:text-muted-foreground flex flex-col gap-1 rounded-(--c-navigation-menu-link-radius) p-(--c-navigation-menu-link-padding) text-sm transition-all outline-none focus-visible:ring-[3px] focus-visible:outline-1 [&_svg:not([class*='size-'])]:size-4 ${styles.root}`,
)

// Content — Base UI
export const navigationMenuContentBaseVariants = cva(
  'w-[calc(100vw_-_40px)] h-full p-2 sm:w-max xs:min-w-[400px] transition-[opacity,transform,translate] duration-[var(--duration)] ease-[var(--easing)] data-[starting-style]:opacity-0 data-[ending-style]:opacity-0 data-[starting-style]:data-[activation-direction=left]:translate-x-[-50%] data-[starting-style]:data-[activation-direction=right]:translate-x-[50%] data-[ending-style]:data-[activation-direction=left]:translate-x-[50%] data-[ending-style]:data-[activation-direction=right]:translate-x-[-50%]',
)

// Positioner — Base UI
export const navigationMenuPositionerVariants = cva(
  "box-border h-[var(--positioner-height)] w-[var(--positioner-width)] max-w-[var(--available-width)] transition-[top,left,right,bottom] duration-[var(--duration)] ease-[var(--easing)] before:absolute before:content-[''] data-[instant]:transition-none data-[side=bottom]:before:top-[-10px] data-[side=bottom]:before:right-0 data-[side=bottom]:before:left-0 data-[side=bottom]:before:h-2.5 data-[side=left]:before:top-0 data-[side=left]:before:right-[-10px] data-[side=left]:before:bottom-0 data-[side=left]:before:w-2.5 data-[side=right]:before:top-0 data-[side=right]:before:bottom-0 data-[side=right]:before:left-[-10px] data-[side=right]:before:w-2.5 data-[side=top]:before:right-0 data-[side=top]:before:bottom-[-10px] data-[side=top]:before:left-0 data-[side=top]:before:h-2.5",
)

// Popup — Base UI (rounded-lg -> popup-radius: values match)
export const navigationMenuPopupBaseVariants = cva(
  `data-[ending-style]:easing-[ease] relative h-[var(--popup-height)] origin-[var(--transform-origin)] rounded-(--c-navigation-menu-popup-radius) bg-popover shadow-lg outline-1 outline-border transition-[opacity,transform,width,height,scale,translate] duration-[var(--duration)] ease-[var(--easing)] data-[ending-style]:scale-90 data-[ending-style]:opacity-0 data-[ending-style]:duration-150 data-[starting-style]:scale-90 data-[starting-style]:opacity-0 w-[var(--popup-width)] xs:w-[var(--popup-width)] dark:shadow-none dark:-outline-offset-1 ${styles.root}`,
)

// Viewport — Base UI
export const navigationMenuViewportBaseVariants = cva('relative h-full w-full overflow-hidden')

// Arrow — Base UI
export const navigationMenuArrowVariants = cva(
  'flex transition-[left] duration-[var(--duration)] ease-[var(--easing)] data-[side=bottom]:top-[-8px] data-[side=left]:right-[-13px] data-[side=left]:rotate-90 data-[side=right]:left-[-13px] data-[side=right]:-rotate-90 data-[side=top]:bottom-[-8px] data-[side=top]:rotate-180',
)

// Indicator — Radix
export const navigationMenuIndicatorVariants = cva(
  'data-[state=visible]:animate-in data-[state=hidden]:animate-out data-[state=hidden]:fade-out data-[state=visible]:fade-in top-full z-[1] flex h-1.5 items-end justify-center overflow-hidden',
)
