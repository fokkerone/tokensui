import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

const commandVariants = cva(
  `flex h-full w-full flex-col overflow-hidden rounded-(--c-command-radius) bg-popover text-popover-foreground ${styles.root}`,
)

const commandItemVariants = cva(
  `relative flex cursor-default gap-2 select-none items-center rounded-sm px-(--c-command-item-px) py-(--c-command-item-py) text-sm outline-none
  data-[disabled=true]:pointer-events-none data-[selected='true']:bg-accent data-[selected=true]:text-accent-foreground data-[disabled=true]:opacity-50
  [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ${styles.root}`,
)

const commandGroupVariants = cva(
  `overflow-hidden p-(--c-command-group-p) text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5
  [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground ${styles.root}`,
)

const commandSeparatorVariants = cva(`-mx-(--c-command-group-p) h-px bg-border ${styles.root}`)

const commandShortcutVariants = cva('ml-auto text-xs tracking-widest text-muted-foreground')

export {
  commandVariants,
  commandItemVariants,
  commandGroupVariants,
  commandSeparatorVariants,
  commandShortcutVariants,
}
