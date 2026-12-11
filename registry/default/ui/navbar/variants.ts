import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

// Root rail — shared
export const navbarVariants = cva(
  'flex fixed top-0 left-0 h-screen w-(--c-navbar-width) flex-col border-r border-sand-600/40 dark:border-sand-700/20 bg-sand-400 dark:bg-black/40 ' + styles.root,
)

// App logo wrapper + inner — shared
export const appLogoVariants = cva('flex h-(--c-navbar-item-height) items-center justify-center')
export const appLogoInnerVariants = cva(
  'flex pt-3 items-center justify-center text-primary-foreground size-7',
)

// Content column — shared
export const navbarContentVariants = cva('flex flex-1 flex-col justify-between py-(--c-navbar-py)')

// Bottom items — shared
export const bottomNavItemsVariants = cva('flex flex-col gap-(--c-navbar-gap) px-(--c-navbar-px)')

// Main items — diverge (base: gap-4, radix: gap-2)
export const navbarMainItemsBaseVariants = cva('flex flex-col gap-(--c-navbar-main-gap) px-(--c-navbar-px) py-(--c-navbar-py)')
export const navbarMainItemsRadixVariants = cva('flex flex-col gap-(--c-navbar-gap) px-(--c-navbar-px) py-(--c-navbar-py)')

// Active item pill — diverge (different dark bg/text tokens; radix adds box-content)
export const navbarItemActiveBaseVariants = cva(
  "dark:bg-neutral-600/30 dark:text-primary rounded-full inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm [&_svg:not([class*='size-'])]:size-4 p-4",
)
export const navbarItemActiveRadixVariants = cva(
  "dark:bg-primary/30 dark:text-energy-green-400 rounded-full inline-flex box-content items-center justify-center gap-2 whitespace-nowrap text-sm [&_svg:not([class*='size-'])]:size-4 p-4",
)
