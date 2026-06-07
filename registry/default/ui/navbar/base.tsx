import "./tokens.css"
import type { ReactNode } from "react";
import { cn } from "@/registry/default/lib/utils";
import { Button } from "@/registry/default/ui/button/base";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip/base";

interface NavbarItemProps {
  children: React.ReactNode;
  label: string;
  active?: boolean;
  className?: string;
}

const NavbarItem = ({
  children,
  label,
  active,
  className,
  ...props
}: NavbarItemProps) => {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          active ? (
            <div className="dark:bg-neutral-600/30 dark:text-primary rounded-full inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm  [&_svg:not([class*='size-'])]:size-4 p-4">
              {children}
              <span className="sr-only">{label}</span>
            </div>
          ) : (
            <Button variant="icon" className="h-12">
              <span>
                {children}
                <span className="sr-only">{label}</span>
              </span>
            </Button>
          )
        }
      ></TooltipTrigger>
      <TooltipContent side="right">{label}</TooltipContent>
    </Tooltip>
  );
};

interface AppLogoProps {
  children: ReactNode;
  [key: string]: unknown;
}

const AppLogo = ({ children, className, ...props }: AppLogoProps) => {
  return (
    <div className="flex h-12 items-center justify-center" {...props}>
      <div className="flex pt-3 items-center justify-center text-primary-foreground size-7">
        {children}
      </div>
    </div>
  );
};

interface NavbarMainItemsProps {
  children: ReactNode;
  key?: string;
  className?: string;
}

const NavbarMainItems = ({
  children,
  className,
  ...props
}: NavbarMainItemsProps) => {
  return (
    <div className={cn("flex flex-col gap-4 px-2 py-4", className)} {...props}>
      {children}
    </div>
  );
};

interface BottomNavItemsProps {
  children: ReactNode;
  key?: string;
  className?: string;
}

const BottomNavItems = ({
  children,
  className,
  ...props
}: BottomNavItemsProps) => {
  return (
    <div className={cn("flex flex-col gap-2 px-2", className)} {...props}>
      {children}
    </div>
  );
};

interface NavbarContentProps {
  children: ReactNode;
  [key: string]: any;
}

const NavbarContent = ({ children, ...props }: NavbarContentProps) => {
  return (
    <div className="flex flex-1 flex-col justify-between py-4" {...props}>
      {children}
    </div>
  );
};

interface NavbarProps {
  children?: ReactNode;
  key?: string;
  className?: string;
}

const Navbar = ({ children, className, ...props }: NavbarProps) => {
  return (
    <TooltipProvider delay={220}>
      <div
        className={cn(
          "flex fixed top-0 left-0 h-screen w-16 flex-col border-r border-sand-600/40 dark:border-sand-700/20 bg-sand-400 dark:bg-black/40",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    </TooltipProvider>
  );
};

export {
  Navbar,
  NavbarItem,
  NavbarMainItems,
  BottomNavItems,
  AppLogo,
  NavbarContent,
};
