import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './checkbox.module.css'

const checkboxVariants = cva(
  `group/checkbox peer shrink-0 focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 dark:[[data-invalid=true]_&]:ring-destructive/20, flex items-center justify-center ${styles.root} ${local.checkbox}`,
  {
    variants: {
      size: {
        sm: local.checkboxSizeSm,
        md: local.checkboxSizeMd,
        lg: local.checkboxSizeLg,
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

export { checkboxVariants }
