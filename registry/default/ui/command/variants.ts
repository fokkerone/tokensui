import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './command.module.css'

const commandVariants = cva(
  `flex h-full w-full flex-col overflow-hidden ${styles.root} ${local.command2}`,
)

const commandItemVariants = cva(
  `relative flex cursor-default gap-2 select-none items-center rounded-sm text-sm outline-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ${styles.root} ${local.item}`,
)

const commandGroupVariants = cva(
  `overflow-hidden [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium ${styles.root} ${local.group}`,
)

const commandSeparatorVariants = cva(`h-px ${styles.root} ${local.separator}`)

const commandShortcutVariants = cva(`ml-auto text-xs tracking-widest ${styles.root} ${local.shortcut}`)

export {
  commandVariants,
  commandItemVariants,
  commandGroupVariants,
  commandSeparatorVariants,
  commandShortcutVariants,
}
