import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './float.module.css'

/**
 * Float pins its child to a corner or edge of the nearest `relative` parent and centres it on
 * that spot. Insets are logical (start/end flip with `dir`); the shift outside comes from the
 * --c-float-offset token in float.module.css.
 */
const floatVariants = cva(`pointer-events-auto absolute z-10 ${styles.root} ${local.float}`, {
  variants: {
    placement: {
      'top-start': `top-0 start-0 ${local.top} ${local.start}`,
      'top-center': `top-0 left-1/2 ${local.top} ${local.center}`,
      'top-end': `top-0 end-0 ${local.top} ${local.end}`,
      'middle-start': `top-1/2 start-0 ${local.middle} ${local.start}`,
      'middle-center': `top-1/2 left-1/2 ${local.middle} ${local.center}`,
      'middle-end': `top-1/2 end-0 ${local.middle} ${local.end}`,
      'bottom-start': `bottom-0 start-0 ${local.bottom} ${local.start}`,
      'bottom-center': `bottom-0 left-1/2 ${local.bottom} ${local.center}`,
      'bottom-end': `bottom-0 end-0 ${local.bottom} ${local.end}`,
    },
  },
  defaultVariants: {
    placement: 'top-end',
  },
})

export { floatVariants }
