import "./tokens.css"
import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Checkbox as BaseCheckbox } from "@base-ui/react";
import { VariantProps } from "class-variance-authority";
import { Check, Minus } from "lucide-react";
import { checkboxVariants } from "./variants";

function Checkbox({
  className,
  size,
  ...props
}: React.ComponentProps<typeof BaseCheckbox.Root> &
  VariantProps<typeof checkboxVariants>) {
  return (
    <BaseCheckbox.Root
      data-slot="checkbox"
      className={cn(checkboxVariants({ size }), className)}
      {...props}
    >
      <BaseCheckbox.Indicator className={cn("text-current")}>
        <Check className="group-data-[state=indeterminate]/checkbox:hidden" />
        <Minus className="hidden group-data-[state=indeterminate]/checkbox:block" />
      </BaseCheckbox.Indicator>
    </BaseCheckbox.Root>
  );
}

export { Checkbox, checkboxVariants };
