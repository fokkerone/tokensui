import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

const resizeableHandleVariants = cva(
  `bg-border ring-offset-background relative flex w-(--c-resizeable-thickness) items-center justify-center
  after:absolute after:inset-y-0 after:left-1/2 after:w-(--c-resizeable-hit-area) after:-translate-x-1/2
  focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden
  aria-[orientation=horizontal]:h-(--c-resizeable-thickness) aria-[orientation=horizontal]:w-full
  aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-(--c-resizeable-hit-area)
  aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0
  aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90 ${styles.root}`,
)

const resizeableGripVariants = cva(
  `bg-border z-10 flex h-(--c-resizeable-handle-length) w-(--c-resizeable-handle-thickness) shrink-0 rounded-(--c-resizeable-handle-radius) ${styles.root}`,
)

export { resizeableHandleVariants, resizeableGripVariants }
