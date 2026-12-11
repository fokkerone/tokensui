import * as React from "react";

export type AsChildProp = { asChild?: boolean };

/** Maps the Radix-style `asChild` prop to Base UI's `render` prop. */
export function withAsChild<P extends { children?: React.ReactNode }>(
  props: P & AsChildProp,
): P {
  const { asChild, children, ...rest } = props;
  if (asChild && React.isValidElement(children)) {
    return { ...rest, render: children } as unknown as P;
  }
  return { ...rest, children } as unknown as P;
}
