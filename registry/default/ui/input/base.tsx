import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { Input as BaseInput } from "@base-ui/react";
import { type VariantProps } from "class-variance-authority";
import {
  inputVariants,
  inputAddonVariants,
  inputGroupVariants,
  inputWrapperVariants,
} from "./variants";

function Input({
  className,
  type,
  inputSize,
  ...props
}: React.ComponentProps<typeof BaseInput> &
  VariantProps<typeof inputVariants>) {
  return (
    <BaseInput
      data-slot="input"
      type={type}
      className={cn(inputVariants({ inputSize }), className)}
      {...props}
    />
  );
}

function InputAddon({
  className,
  inputSize,
  mode,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputAddonVariants>) {
  return (
    <div
      data-slot="input-addon"
      className={cn(inputAddonVariants({ inputSize, mode }), className)}
      {...props}
    />
  );
}

function InputGroup({
  className,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupVariants>) {
  return (
    <div
      data-slot="input-group"
      className={cn(inputGroupVariants(), className)}
      {...props}
    />
  );
}

function InputWrapper({
  className,
  inputSize,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputWrapperVariants>) {
  return (
    <div
      data-slot="input-wrapper"
      className={cn(
        inputVariants({ inputSize }),
        inputWrapperVariants({ inputSize }),
        className,
      )}
      {...props}
    />
  );
}

export {
  Input,
  InputAddon,
  InputGroup,
  InputWrapper,
  inputVariants,
  inputAddonVariants,
};
