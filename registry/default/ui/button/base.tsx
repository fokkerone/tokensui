import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { withAsChild, type AsChildProp } from "@/registry/default/lib/as-child";
import { type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { buttonVariants } from "./variants";

type ButtonProps = ButtonPrimitive.Props & AsChildProp &
  VariantProps<typeof buttonVariants> & {
    ref?: React.RefObject<HTMLButtonElement | null>;
  };

const Button = ({
  className,
  variant = "default",
  size = "md",
  shape = "rounded",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants> & AsChildProp) => {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, shape }), className)}
      {...withAsChild(props, { nativeButton: true })}
    />
  );
};

export { Button, buttonVariants, type ButtonProps };
