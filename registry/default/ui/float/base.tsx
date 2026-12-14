import * as React from 'react'
import { mergeProps } from '@base-ui/react/merge-props'
import { useRender } from '@base-ui/react/use-render'
import type { VariantProps } from 'class-variance-authority'
import { cn } from '@/registry/default/lib/utils'
import { floatVariants } from './variants'

export type FloatPlacement = NonNullable<VariantProps<typeof floatVariants>['placement']>

export interface FloatProps extends useRender.ComponentProps<'div'> {
  /** Corner or edge of the positioned parent the element is centred on. Default `top-end`. */
  placement?: FloatPlacement
  /** Render the child element instead of a div, merging props and classes. */
  asChild?: boolean
}

/**
 * Pins a small element (count badge, status dot, remove button) to a corner or edge of its
 * `relative` parent, centred on that spot so half of it hangs outside.
 * A positioned div and nothing more: no state, nothing to open.
 */
function Float({ placement = 'top-end', asChild = false, render, className, children, ...props }: FloatProps) {
  const child = asChild && React.isValidElement(children) ? (children as React.ReactElement<Record<string, unknown>>) : null
  // with asChild the child keeps its own data-slot (themes and tokens target it)
  const own = {
    ...(child ? {} : { 'data-slot': 'float' }),
    'data-placement': placement,
    className: cn(floatVariants({ placement }), className),
  }

  return useRender({
    render: child ?? render ?? <div />,
    props: child ? mergeProps<'div'>(own, props) : mergeProps<'div'>(own, { ...props, children }),
  })
}

export { Float, floatVariants }
