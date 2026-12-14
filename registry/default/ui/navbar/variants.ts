import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './navbar.module.css'

// Root rail — shared
export const navbarVariants = cva(
  `flex fixed top-0 left-0 h-screen flex-col border-r border-sand-600/40 dark:border-sand-700/20 bg-sand-400 ${local.navbar} ` + styles.root,
)

// App logo wrapper + inner — shared
export const appLogoVariants = cva(`flex items-center justify-center ${local.appLogo}`)
export const appLogoInnerVariants = cva(
  `flex pt-3 items-center justify-center size-7 ${styles.root} ${local.appLogoInner}`,
)

// Content column — shared
export const navbarContentVariants = cva(`flex flex-1 flex-col justify-between ${local.content}`)

// Bottom items — shared
export const bottomNavItemsVariants = cva(`flex flex-col ${local.bottomNavItems}`)

// Main items — diverge (base: gap-4, radix: gap-2)
export const navbarMainItemsBaseVariants = cva(`flex flex-col ${local.mainItemsBase}`)
// Active item pill — diverge (different dark bg/text tokens; radix adds box-content)
export const navbarItemActiveBaseVariants = cva(
  `rounded-full inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm [&_svg:not([class*='size-'])]:size-4 p-4 ${styles.root} ${local.itemActiveBase}`,
)
