import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './trace.module.css'

/**
 * Trace: one line per step an agent takes. Colours, sizes, the shimmer of a running line and
 * the rule beside opened content come from --c-trace-* tokens in trace.module.css.
 */
const traceVariants = cva(
  `flex min-w-0 flex-col items-start ${styles.root} ${local.trace} [&>a]:flex [&>a]:max-w-full [&>button]:flex [&>button]:max-w-full [&>button]:text-start`,
)

const traceLineVariants = cva(`flex min-w-0 max-w-full items-center ${local.line}`)

const traceIconVariants = cva(`flex shrink-0 items-center justify-center ${local.icon}`)

const traceTitleVariants = cva(`min-w-0 truncate ${local.title}`)

const traceDescriptionVariants = cva(`shrink-0 tabular-nums ${local.description}`)

const traceCollapsibleVariants = cva(`flex w-full min-w-0 flex-col items-start`)

const traceTriggerVariants = cva(
  `inline-flex max-w-full cursor-pointer items-center text-start transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${local.trigger}`,
)

const traceChevronVariants = cva(`shrink-0 transition-[rotate] duration-200 motion-reduce:transition-none ${local.chevron}`)

const tracePanelVariants = cva(
  `w-full overflow-hidden h-[var(--collapsible-panel-height)] transition-[height] duration-200 ease-out data-[ending-style]:h-0 data-[starting-style]:h-0 motion-reduce:transition-none`,
  {
    variants: {
      disableAnimation: {
        true: 'transition-none',
        false: '',
      },
    },
    defaultVariants: { disableAnimation: false },
  },
)

const traceContentVariants = cva(`flex flex-col gap-2 ${local.content}`)

const traceOutputVariants = cva(`m-0 overflow-auto font-mono ${styles.root} ${local.output}`, {
  variants: {
    wrap: {
      true: 'whitespace-pre-wrap break-words',
      false: 'whitespace-pre',
    },
  },
  defaultVariants: { wrap: false },
})

export {
  traceVariants,
  traceLineVariants,
  traceIconVariants,
  traceTitleVariants,
  traceDescriptionVariants,
  traceCollapsibleVariants,
  traceTriggerVariants,
  traceChevronVariants,
  tracePanelVariants,
  traceContentVariants,
  traceOutputVariants,
}
