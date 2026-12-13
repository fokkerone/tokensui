import { cva } from 'class-variance-authority'
import styles from './tokens.module.css'
import local from './toggle.module.css'

const toggleVariants = cva(
  `cursor-pointer inline-flex items-center justify-center shrink-0 font-medium transition-colors focus-visible:outline-hidden focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 ${styles.root} ${local.toggle}`,
  {
    variants: {
      variant: {
        default: local.toggleDefault,
        outline: local.toggleOutline,
      },
      size: {
        sm: `leading-4 ${local.toggleSizeSm}`,
        md: `leading-5 ${local.toggleSizeMd}`,
        lg: `leading-5 ${local.toggleSizeLg}`,
      },
    },
    defaultVariants: {
      variant: 'default',
      size:    'md',
    },
  },
)

export { toggleVariants }
