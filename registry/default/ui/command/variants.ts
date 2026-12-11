import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

export const commandVariants = cva(
  `bg-popover text-popover-foreground
  border border-border shadow-md rounded-(--c-command-radius)
  focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2
  dark:focus:ring-ring/40 ${styles.root}`,
  {
    variants: {
      size: {
        sm: 'w-(--c-command-width-sm)',
        md: 'w-(--c-command-width-md)',
        lg: 'w-(--c-command-width-lg)',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

const commandItemVariants = cva(
  `data-selected:bg-muted data-selected:text-foreground data-selected:*:[svg]:text-foreground
  relative flex cursor-default items-center gap-2 rounded-sm
  px-(--c-command-item-px) py-(--c-command-item-py) text-sm outline-hidden
  select-none in-data-[slot=dialog-content]:rounded-lg! [&_svg:not([class*='size-'])]:size-4
  group/command-item data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50
  [&_svg]:pointer-events-none [&_svg]:shrink-0 ${styles.root}`,
)

const commandGroupVariants = cva(
  `overflow-hidden p-(--c-command-group-p) text-foreground
  **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:py-1.5
  **:[[cmdk-group-heading]]:text-xs **:[[cmdk-group-heading]]:font-medium
  **:[[cmdk-group-heading]]:text-muted-foreground ${styles.root}`,
)

const commandSeparatorVariants = cva(`-mx-(--c-command-group-p) h-px bg-border ${styles.root}`)
const commandShortcutVariants  = cva(`ms-auto text-xs tracking-widest text-muted-foreground`)

export {
  commandItemVariants,
  commandGroupVariants,
  commandSeparatorVariants,
  commandShortcutVariants,
}
