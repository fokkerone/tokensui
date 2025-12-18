import { Button as ButtonPrimitive } from '@base-ui/react';
import { type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';
import styles from './button.module.css';
import { buttonVariants } from './variants';

export type ButtonProps = ButtonPrimitive.Props &
  VariantProps<typeof buttonVariants> & {
    ref?: React.RefObject<HTMLButtonElement | null>;
  };

function Button({ className, variant, size, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }), styles.root)}
      {...props}
    />
  );
}

export { Button, buttonVariants };
