import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './toggle-group.module.css'

// Toggle Group root
export const toggleGroupVariants = cva(
  `group/toggle-group flex items-center data-[variant=outline]:gap-0 data-[variant=outline]:shadow-xs ${styles.root} ${local.toggleGroup}`,
)

// Toggle Group item — structural classes layered on top of the shared `toggleVariants`
export const toggleGroupItemVariants = cva(
  `shrink-0 shadow-none focus:z-10 focus-visible:z-10 data-[variant=outline]:border-s-0 data-[variant=outline]:first:border-s ${local.item}`,
)
