import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

// Toggle Group root
export const toggleGroupVariants = cva(
  `group/toggle-group flex items-center rounded-(--c-toggle-group-radius) gap-(--c-toggle-group-gap) data-[variant=outline]:gap-0 data-[variant=outline]:shadow-xs ${styles.root}`,
)

// Toggle Group item — structural classes layered on top of the shared `toggleVariants`
export const toggleGroupItemVariants = cva(
  'shrink-0 shadow-none data-[variant=outline]:rounded-none data-[variant=outline]:first:rounded-s-(--c-toggle-group-radius) data-[variant=outline]:last:rounded-e-(--c-toggle-group-radius) focus:z-10 focus-visible:z-10 data-[variant=outline]:border-s-0 data-[variant=outline]:first:border-s',
)
