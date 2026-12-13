import type { ReactNode } from "react";
import { cn } from "@/registry/default/lib/utils";
import { Button } from "@/registry/default/ui/button/base";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/registry/default/ui/tooltip/base";
import {
  navbarVariants,
  appLogoVariants,
  appLogoInnerVariants,
  navbarContentVariants,
  bottomNavItemsVariants,
  navbarMainItemsBaseVariants,
  navbarItemActiveBaseVariants,
} from "./variants";
import local from "./navbar.module.css";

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
            <div className={navbarItemActiveBaseVariants()}>
              {children}
              <span className="sr-only">{label}</span>
            </div>
          ) : (
            <Button variant="icon" className={local.button}>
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
    <div className={appLogoVariants()} {...props}>
      <div className={appLogoInnerVariants()}>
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
    <div className={cn(navbarMainItemsBaseVariants(), className)} {...props}>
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
    <div className={cn(bottomNavItemsVariants(), className)} {...props}>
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
    <div className={navbarContentVariants()} {...props}>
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
        className={cn(navbarVariants(), className)}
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
