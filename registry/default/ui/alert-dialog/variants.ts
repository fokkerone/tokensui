import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

/* ── Base UI (base.tsx) — grid / media design ───────────────────────────── */

const alertDialogContentVariants = cva(
  `data-open:animate-in data-closed:animate-out data-closed:fade-out-0 data-open:fade-in-0
  data-closed:zoom-out-95 data-open:zoom-in-95 bg-background ring-foreground/10
  group/alert-dialog-content fixed top-1/2 left-1/2 z-50 grid w-full -translate-x-1/2 -translate-y-1/2
  gap-(--alert-dialog-gap) rounded-(--alert-dialog-radius) p-(--alert-dialog-py)
  ring-1 duration-100 outline-none
  data-[size=default]:max-w-xs data-[size=sm]:max-w-xs data-[size=default]:sm:max-w-sm ${styles.root}`,
)

const alertDialogFooterVariants = cva(
  `bg-muted/50 -mx-(--alert-dialog-px) -mb-(--alert-dialog-py) flex flex-col-reverse gap-2
  rounded-b-(--alert-dialog-radius) border-t p-(--alert-dialog-py)
  group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2
  sm:flex-row sm:justify-end ${styles.root}`,
)

/* ── Radix (radix.tsx) — legacy flex design ─────────────────────────────── */

const alertDialogContentRadixVariants = cva(
  `fixed left-[50%] top-[50%] z-50 grid w-full max-w-(--alert-dialog-radix-max-width)
  translate-x-[-50%] translate-y-[-50%] gap-(--alert-dialog-gap) border bg-background
  p-(--alert-dialog-radix-py) shadow-lg shadow-black/5 duration-200
  data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0
  data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95
  sm:rounded-(--alert-dialog-radix-radius) ${styles.root}`,
)

export {
  alertDialogContentVariants,
  alertDialogFooterVariants,
  alertDialogContentRadixVariants,
}
