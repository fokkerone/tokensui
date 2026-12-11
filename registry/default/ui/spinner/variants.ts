import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'

// Spinner — size scale from tokens; default `sm` preserves current output
export const spinnerVariants = cva(`animate-spin ${styles.root}`, {
  variants: {
    size: {
      xs: 'size-(--c-spinner-size-xs)',
      sm: 'size-(--c-spinner-size-sm)',
      md: 'size-(--c-spinner-size-md)',
      lg: 'size-(--c-spinner-size-lg)',
      xl: 'size-(--c-spinner-size-xl)',
    },
  },
  defaultVariants: {
    size: 'sm',
  },
})
