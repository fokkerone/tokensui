import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './spinner.module.css'

// Spinner — size scale from tokens; default `sm` preserves current output
export const spinnerVariants = cva(`animate-spin ${styles.root}`, {
  variants: {
    size: {
      xs: local.spinnerSizeXs,
      sm: local.spinnerSizeSm,
      md: local.spinnerSizeMd,
      lg: local.spinnerSizeLg,
      xl: local.spinnerSizeXl,
    },
  },
  defaultVariants: {
    size: 'sm',
  },
})
