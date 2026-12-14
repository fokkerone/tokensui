import * as React from "react";

export type AsChildProp = { asChild?: boolean };

const isButtonLike = (el: React.ReactElement) => {
  const t = el.type as { displayName?: string; name?: string } | string;
  return typeof t === "string" ? t === "button" : /Button$/.test(t.displayName ?? t.name ?? "");
};

/**
 * Maps the Radix-style `asChild` prop to Base UI's `render` prop.
 * With `nativeButton`, also tells Base UI whether the child is a real button.
 */
export function withAsChild<P extends { children?: React.ReactNode }>(
  props: P & AsChildProp,
  options?: { nativeButton?: boolean },
): P {
  const { asChild, children, ...rest } = props;
  if (asChild && React.isValidElement(children)) {
    const extra = options?.nativeButton ? { nativeButton: isButtonLike(children) } : {};
    return { ...extra, ...rest, render: children } as unknown as P;
  }
  return { ...rest, children } as unknown as P;
}
