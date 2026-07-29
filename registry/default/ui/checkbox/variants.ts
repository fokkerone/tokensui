import { cva } from 'class-variance-authority'
import { tokens } from '@/lib/utils'
import { checkboxSizes } from './tokens'
import styles from './tokens.module.css'

const checkboxVariants = cva(
  `group/checkbox peer bg-background shrink-0 border border-input ring-offset-background
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
  disabled:cursor-not-allowed disabled:opacity-50
  aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10
  dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
  in-data-[invalid=true]:border-destructive/60
  dark:[[data-invalid=true]_&]:ring-destructive/20,
  flex items-center justify-center
  in-data-[invalid=true]:ring-destructive/10
  dark:in-data-[invalid=true]:border-destructive dark:in-data-[invalid=true]:ring-destructive/20
  data-[state=checked]:bg-primary data-checked:bg-primary
  data-[state=checked]:border-primary data-checked:border-primary
  data-[state=checked]:text-primary-foreground data-checked:text-primary-foreground
  data-[state=indeterminate]:bg-primary data-indeterminate:bg-primary
  data-[state=indeterminate]:border-primary data-indeterminate:border-primary
  data-[state=indeterminate]:text-primary-foreground data-indeterminate:text-primary-foreground ${styles.root}`,
  {
    variants: {
      size: {
        sm: tokens(checkboxSizes, 'sm'),
        md: tokens(checkboxSizes, 'md'),
        lg: tokens(checkboxSizes, 'lg'),
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

export { checkboxVariants }
