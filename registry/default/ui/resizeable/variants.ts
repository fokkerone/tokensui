import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

const resizeableHandleVariants = cva(
  `bg-border ring-offset-background relative flex w-(--resizeable-thickness) items-center justify-center
  after:absolute after:inset-y-0 after:left-1/2 after:w-(--resizeable-hit-area) after:-translate-x-1/2
  focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden
  aria-[orientation=horizontal]:h-(--resizeable-thickness) aria-[orientation=horizontal]:w-full
  aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-(--resizeable-hit-area)
  aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0
  aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90 ${styles.root}`,
)

const resizeableGripVariants = cva(
  `bg-border z-10 flex h-(--resizeable-handle-length) w-(--resizeable-handle-thickness) shrink-0 rounded-(--resizeable-handle-radius) ${styles.root}`,
)

export { resizeableHandleVariants, resizeableGripVariants }
