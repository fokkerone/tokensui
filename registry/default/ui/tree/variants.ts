import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './tree.module.css'

const treeRootVariants = cva('flex flex-col')

const treeItemVariants = cva(
  `z-10 outline-hidden select-none focus:z-20 data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ${styles.root} ${local.item}`,
)

const treeItemLabelVariants = cva(
  `flex items-center transition-colors [&_svg]:pointer-events-none [&_svg]:shrink-0 text-sm ${styles.root} ${local.itemLabel}`,
)

const treeDragLineVariants = cva(
  `z-30 -mt-px ${styles.root} ${local.dragLine}`,
)

export { treeRootVariants, treeItemVariants, treeItemLabelVariants, treeDragLineVariants }
