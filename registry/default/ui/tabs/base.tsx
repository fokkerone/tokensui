"use client";

import * as React from "react";
import { withAsChild, type AsChildProp } from "@/registry/default/lib/as-child";
import { cn } from "@/registry/default/lib/utils";
import { Tabs as BaseTabs } from "@base-ui/react";
import { cva, type VariantProps } from "class-variance-authority";
import { tabsListVariants, tabsTriggerVariants } from "./variants";
import tokenStyles from "./tokens.module.css";
import local from "./tabs.module.css";
// Variants for TabsContent
const tabsContentVariants = cva(
  `mt-2.5 focus-visible:outline-hidden focus-visible:ring-offset-2 ${tokenStyles.root} ${local.content}`,
  {
    variants: {
      variant: {
        default: "",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

// Context
type TabsContextType = {
  variant?: "default" | "button" | "line";
  size?: "lg" | "sm" | "xs" | "md";
};
const TabsContext = React.createContext<TabsContextType>({
  variant: "default",
  size: "md",
});

// Components
function Tabs({
  className,
  ...props
}: React.ComponentProps<typeof BaseTabs.Root>) {
  return (
    <BaseTabs.Root data-slot="tabs" className={cn("", className)} {...props} />
  );
}

function TabsList({
  className,
  variant = "default",
  shape = "default",
  size = "md",
  ...props
}: React.ComponentProps<typeof BaseTabs.List> &
  VariantProps<typeof tabsListVariants>) {
  return (
    <TabsContext.Provider
      value={{ variant: variant || "default", size: size || "md" }}
    >
      <BaseTabs.List
        data-slot="tabs-list"
        className={cn(tabsListVariants({ variant, shape, size }), className)}
        {...props}
      />
    </TabsContext.Provider>
  );
}

function TabsTrigger({
  className,
  ...props
}: React.ComponentProps<typeof BaseTabs.Tab> & AsChildProp) {
  const { variant, size } = React.useContext(TabsContext);

  return (
    <BaseTabs.Tab
      data-slot="tabs-trigger"
      className={cn(tabsTriggerVariants({ variant, size }), className)}
      {...withAsChild(props, { nativeButton: true })}
    />
  );
}

function TabsContent({
  className,
  variant,
  ...props
}: React.ComponentProps<typeof BaseTabs.Panel> &
  VariantProps<typeof tabsContentVariants>) {
  return (
    <BaseTabs.Panel
      data-slot="tabs-content"
      className={cn(tabsContentVariants({ variant }), className)}
      {...props}
    />
  );
}

export { Tabs, TabsContent, TabsList, TabsTrigger };
