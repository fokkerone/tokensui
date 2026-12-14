import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './textarea.module.css'

const textareaVariants = cva(
  `w-full transition-[color,box-shadow] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50 [[readonly]]:opacity-70 ${styles.root} ${local.textarea}`,
  {
    variants: {
      variant: {
        sm: `leading-4 ${local.textareaSm}`,
        md: `leading-5 ${local.textareaMd}`,
        lg: `leading-5 ${local.textareaLg}`,
      },
    },
    defaultVariants: {
      variant: 'md',
    },
  },
)

export { textareaVariants }
