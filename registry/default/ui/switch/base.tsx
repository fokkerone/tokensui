import * as React from "react";
import { Switch as SwitchPrimitive } from "@base-ui/react";
import { cva, VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import {
  switchVariants,
  switchIndicatorVariants,
  switchThumbVariants,
} from "./variants";
// Define a context for `size` state
const SwitchContext = React.createContext<{
  size: "sm" | "md" | "lg";
  permanent: boolean;
}>({
  size: "md",
  permanent: false,
});

const useSwitchContext = () => {
  const context = React.useContext(SwitchContext);
  if (!context) {
    throw new Error("SwitchThumb must be used within a Switch component");
  }
  return context;
};

// Define the variants for the Switch using cva.
// const switchVariants = cva(
//   `
//     peer data-[checked]:bg-primary data-[unchecked]:bg-input focus-visible:border-ring focus-visible:ring-ring/50 dark:data-[unchecked]:bg-input/80
//     aria-invalid:border-destructive/60 aria-invalid:ring-destructive/10 dark:aria-invalid:border-destructive dark:aria-invalid:ring-destructive/20
//     inline-flex shrink-0 items-center rounded-full border border-transparent shadow-xs transition-all outline-none focus-visible:ring-[3px]
//     disabled:cursor-not-allowed disabled:opacity-50
//   `,
//   {
//     variants: {
//       size: {
//         sm: "h-4 w-6",
//         md: "h-5 w-8",
//         lg: "h-6 w-10",
//       },
//     },
//     defaultVariants: {
//       size: "md",
//     },
//   },
// );

interface SwitchProps
  extends
    React.ComponentProps<typeof SwitchPrimitive.Root>,
    VariantProps<typeof switchVariants> {
  children?: React.ReactNode;
}
function Switch({
  className,
  children,
  size = "md",
  shape,
  ...props
}: SwitchProps) {
  const context = useSwitchContext();
  const permanent = context?.permanent ?? false;
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      className={cn(switchVariants({ shape, size, permanent }), className)}
      {...props}
    >
      {children ?? <SwitchThumb />}
    </SwitchPrimitive.Root>
  );
}

function SwitchThumb({
  className,
  size,
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Thumb> &
  Partial<VariantProps<typeof switchThumbVariants>>) {
  const context = useSwitchContext();
  const effectiveSize = size ?? context.size;

  return (
    <SwitchPrimitive.Thumb
      data-slot="switch-thumb"
      className={cn(switchThumbVariants({ size: effectiveSize }), className)}
      {...props}
    />
  );
}

export { Switch, SwitchThumb, switchVariants };
