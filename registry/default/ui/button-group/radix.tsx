import * as React from "react";
import { cn } from "@/registry/default/lib/utils";
import { type VariantProps } from "class-variance-authority";
import { buttonGroupVariants } from "./variants";
import styles from "./button-group.module.css";
import tokenStyles from "./tokens.module.css";

export interface ButtonGroupProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof buttonGroupVariants> {}

const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  ({ className, orientation = "horizontal", attached = true, ...props }, ref) => {
    return (
      <div
        ref={ref}
        data-slot="button-group"
        data-orientation={orientation}
        data-attached={attached ? "true" : "false"}
        className={cn(styles.root, tokenStyles.root, buttonGroupVariants({ orientation, attached }), className)}
        role="group"
        {...props}
      />
    );
  },
);
ButtonGroup.displayName = "ButtonGroup";

export { ButtonGroup };
