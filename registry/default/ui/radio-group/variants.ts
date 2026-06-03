import { cva } from 'class-variance-authority'
import { tokens } from '@/lib/utils'
import { radioSizes } from './tokens'

const radioGroupVariants = cva('grid gap-2.5', {
  variants: {
    variant: {
      primary: '',
      mono:    '',
    },
    size: {
      sm: '',
      md: '',
      lg: '',
    },
  },
  defaultVariants: {
    variant: 'primary',
    size:    'md',
  },
})

const radioItemVariants = cva(
  `peer aspect-square rounded-full border outline-hidden ring-offset-background
  focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2
  disabled:cursor-not-allowed disabled:opacity-50
  aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10
  dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
  [[data-invalid=true]_&]:border-destructive/60 [[data-invalid=true]_&]:ring-destructive/10
  dark:[[data-invalid=true]_&]:border-destructive dark:[[data-invalid=true]_&]:ring-destructive/20
  border-input text-primary data-[state=checked]:bg-primary data-[state=checked]:border-primary data-[state=checked]:text-primary-foreground`,
  {
    variants: {
      size: {
        sm: tokens(radioSizes, 'sm'),
        md: tokens(radioSizes, 'md'),
        lg: tokens(radioSizes, 'lg'),
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
)

export { radioGroupVariants, radioItemVariants }
