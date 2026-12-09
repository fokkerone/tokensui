import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

// Spinner — size scale from tokens; default `sm` preserves current output
export const spinnerVariants = cva(`animate-spin ${styles.root}`, {
  variants: {
    size: {
      xs: 'size-(--spinner-size-xs)',
      sm: 'size-(--spinner-size-sm)',
      md: 'size-(--spinner-size-md)',
      lg: 'size-(--spinner-size-lg)',
      xl: 'size-(--spinner-size-xl)',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
})
