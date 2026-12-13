import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './resizeable.module.css'

const resizeableHandleVariants = cva(
  `flex items-center justify-center focus-visible:outline-hidden aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90 ${styles.root} ${local.handle}`,
)

const resizeableGripVariants = cva(
  `z-10 flex shrink-0 ${styles.root} ${local.grip}`,
)

export { resizeableHandleVariants, resizeableGripVariants }
