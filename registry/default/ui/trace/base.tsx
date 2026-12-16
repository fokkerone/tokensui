'use client'

import * as React from 'react'
import { Collapsible as BaseCollapsible } from '@base-ui/react/collapsible'
import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import { ChevronRightIcon } from 'lucide-react'
import { cn } from '@/registry/default/lib/utils'
import {
  traceChevronVariants,
  traceCollapsibleVariants,
  traceContentVariants,
  traceDescriptionVariants,
  traceIconVariants,
  traceLineVariants,
  traceOutputVariants,
  tracePanelVariants,
  traceTitleVariants,
  traceTriggerVariants,
  traceVariants,
} from './variants'

export type TraceStatus = 'running' | 'error' | 'pending'

/** A list of steps an agent took, one line each. Adds no role of its own. */
function Trace({ className, render, ...props }: useRender.ComponentProps<'div'>) {
  const own = { 'data-slot': 'trace', className: cn(traceVariants(), className) }
  return useRender({ defaultTagName: 'div', render, props: mergeProps<'div'>(own, props) })
}

export interface TraceLineProps extends useRender.ComponentProps<'span'> {
  /** The state of the work the line reports. Say it in the title as well: colour and motion are only visual. */
  status?: TraceStatus
}

/** One step. A span read as text, until it is put inside a trigger or a link. */
function TraceLine({ status, className, render, ...props }: TraceLineProps) {
  const own = { 'data-slot': 'trace-line', 'data-status': status, className: cn(traceLineVariants(), className) }
  return useRender({ defaultTagName: 'span', render, props: mergeProps<'span'>(own, props) })
}

/** The step's icon, hidden from screen readers. */
function TraceIcon({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="trace-icon" aria-hidden="true" className={cn(traceIconVariants(), className)} {...props} />
}

/** Names the line. Truncates first when the line runs short. Shimmers while the line is running. */
function TraceTitle({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="trace-title" className={cn(traceTitleVariants(), className)} {...props} />
}

/** A short note after the title, such as 14s or +48 −12. Never shrinks. */
function TraceDescription({ className, ...props }: React.ComponentProps<'span'>) {
  return <span data-slot="trace-description" className={cn(traceDescriptionVariants(), className)} {...props} />
}

/** A line that opens onto its output. Closed unless `defaultOpen` or `open` is set. */
function TraceCollapsible({ className, ...props }: React.ComponentProps<typeof BaseCollapsible.Root>) {
  return (
    <BaseCollapsible.Root
      data-slot="trace-collapsible"
      className={(state) =>
        cn(traceCollapsibleVariants(), typeof className === 'function' ? className(state) : className)
      }
      {...props}
    />
  )
}

/** Wraps the TraceLine in a button with aria-expanded and adds the chevron after it. */
function TraceCollapsibleTrigger({
  className,
  children,
  ...props
}: React.ComponentProps<typeof BaseCollapsible.Trigger>) {
  return (
    <BaseCollapsible.Trigger
      data-slot="trace-collapsible-trigger"
      className={(state) => cn(traceTriggerVariants(), typeof className === 'function' ? className(state) : className)}
      {...props}
    >
      {children}
      <ChevronRightIcon aria-hidden="true" className={traceChevronVariants()} />
    </BaseCollapsible.Trigger>
  )
}

export interface TraceCollapsibleContentProps extends React.ComponentProps<typeof BaseCollapsible.Panel> {
  /** Opens and closes at once, without the height animation. */
  disableAnimation?: boolean
}

/** The output behind a line, indented behind a thin rule. Stays mounted while closed, so nested lines keep their state. */
function TraceCollapsibleContent({
  className,
  children,
  disableAnimation = false,
  keepMounted = true,
  ...props
}: TraceCollapsibleContentProps) {
  return (
    <BaseCollapsible.Panel
      data-slot="trace-collapsible-content"
      keepMounted={keepMounted}
      className={tracePanelVariants({ disableAnimation })}
      {...props}
    >
      <div className={cn(traceContentVariants(), typeof className === 'string' ? className : undefined)}>
        {children}
      </div>
    </BaseCollapsible.Panel>
  )
}

export interface TraceOutputProps extends React.ComponentProps<'pre'> {
  /** Breaks long lines instead of scrolling sideways. */
  wrap?: boolean
  /** Numbers each line. Needs a string child. */
  lineNumbers?: boolean
}

/** A step's output as monospace text. Scrolls past its max height and takes focus so it scrolls from the keyboard. */
function TraceOutput({ className, wrap = false, lineNumbers = false, children, ...props }: TraceOutputProps) {
  const lines = lineNumbers && typeof children === 'string' ? children.replace(/\n$/, '').split('\n') : null
  return (
    <pre
      data-slot="trace-output"
      data-line-numbers={lines ? '' : undefined}
      tabIndex={0}
      className={cn(
        traceOutputVariants({ wrap }),
        lines &&
          '[counter-reset:trace-line] [&>span]:block [&>span]:before:me-4 [&>span]:before:inline-block [&>span]:before:w-[2ch] [&>span]:before:text-end [&>span]:before:[counter-increment:trace-line] [&>span]:before:content-[counter(trace-line)]',
        className,
      )}
      {...props}
    >
      {lines ? lines.map((line, i) => <span key={i}>{line || ' '}</span>) : children}
    </pre>
  )
}

export {
  Trace,
  TraceLine,
  TraceIcon,
  TraceTitle,
  TraceDescription,
  TraceCollapsible,
  TraceCollapsibleTrigger,
  TraceCollapsibleContent,
  TraceOutput,
}
