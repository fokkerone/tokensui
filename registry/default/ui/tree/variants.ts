import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

const treeRootVariants = cva('flex flex-col')

const treeItemVariants = cva(
  `z-10 ps-(--tree-padding) outline-hidden select-none not-last:pb-(--c-tree-item-gap) focus:z-20
  data-[disabled]:pointer-events-none data-[disabled]:opacity-50 ${styles.root}`,
)

const treeItemLabelVariants = cva(
  `in-focus-visible:ring-ring/50 bg-background hover:bg-accent in-data-[selected=true]:bg-accent
  in-data-[selected=true]:text-accent-foreground in-data-[drag-target=true]:bg-accent flex items-center
  gap-(--c-tree-gap) transition-colors not-in-data-[folder=true]:ps-(--c-tree-label-indent) in-focus-visible:ring-[3px]
  in-data-[search-match=true]:bg-blue-50! [&_svg]:pointer-events-none [&_svg]:shrink-0
  rounded-(--c-tree-radius) py-(--c-tree-py) px-(--c-tree-px) text-sm ${styles.root}`,
)

const treeDragLineVariants = cva(
  `bg-primary before:bg-background before:border-primary absolute z-30 -mt-px h-0.5 w-[unset]
  before:absolute before:-top-[3px] before:left-0 before:size-2 before:border-2 before:rounded-full`,
)

export { treeRootVariants, treeItemVariants, treeItemLabelVariants, treeDragLineVariants }
