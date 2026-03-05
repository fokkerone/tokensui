import {
  Navbar,
  NavbarItem,
  NavbarMainItems,
  BottomNavItems,
  AppLogo,
  NavbarContent,
} from "@/registry/default/ui/navbar/base";

import {
  Home,
  Lock,
  FileText,
  Settings2,
  BarChart3,
  User2,
} from "lucide-react";

import { motion, useAnimation } from "motion/react";
import type { HTMLAttributes } from "react";
import { forwardRef, useCallback, useImperativeHandle, useRef } from "react";
import {
  SidebarTrigger,
  useSidebar,
} from "@/registry/default/ui/sidebar/radix";
import { cn } from "@/lib/utils";

export interface BotIconHandle {
  startAnimation: () => void;
  stopAnimation: () => void;
}

interface BotIconProps extends HTMLAttributes<HTMLDivElement> {
  size?: number;
}

const BotIcon = forwardRef<BotIconHandle, BotIconProps>(
  ({ onMouseEnter, onMouseLeave, className, size = 28, ...props }, ref) => {
    const controls = useAnimation();
    const isControlledRef = useRef(false);

    useImperativeHandle(ref, () => {
      isControlledRef.current = true;

      return {
        startAnimation: () => controls.start("animate"),
        stopAnimation: () => controls.start("normal"),
      };
    });

    const handleMouseEnter = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (isControlledRef.current) {
          onMouseEnter?.(e);
        } else {
          controls.start("animate");
        }
      },
      [controls, onMouseEnter],
    );

    const handleMouseLeave = useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (isControlledRef.current) {
          onMouseLeave?.(e);
        } else {
          controls.start("normal");
        }
      },
      [controls, onMouseLeave],
    );

    return (
      <div
        className={cn(className)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        {...props}
      >
        <svg
          fill="none"
          height={size}
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth="2"
          viewBox="0 0 24 24"
          width={size}
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M12 8V4H8" />
          <rect height="12" rx="2" width="16" x="4" y="8" />
          <path d="M2 14h2" />
          <path d="M20 14h2" />

          <motion.line
            animate={controls}
            initial="normal"
            variants={{
              normal: { y1: 13, y2: 15 },
              animate: {
                y1: [13, 14, 13],
                y2: [15, 14, 15],
                transition: {
                  duration: 0.5,
                  ease: "easeInOut",
                  delay: 0.2,
                },
              },
            }}
            x1={15}
            x2={15}
          />

          <motion.line
            animate={controls}
            initial="normal"
            variants={{
              normal: { y1: 13, y2: 15 },
              animate: {
                y1: [13, 14, 13],
                y2: [15, 14, 15],
                transition: {
                  duration: 0.5,
                  ease: "easeInOut",
                  delay: 0.2,
                },
              },
            }}
            x1={9}
            x2={9}
          />
        </svg>
      </div>
    );
  },
);

export default function DefaultDemo() {
  const { open } = useSidebar();
  return (
    <Navbar className="z-300 dark:bg-neutral-900">
      <AppLogo href="/" className="h-24 w-12">
        <BotIcon className="text-foreground" size={30} />
      </AppLogo>
      {/* Navigation Sections */}
      <NavbarContent>
        {/* Section 1: Main Navigation */}
        <NavbarMainItems className="border-b-amber-400">
          {!open && (
            <NavbarItem label="Dashboard">
              <SidebarTrigger className="w-4" />
            </NavbarItem>
          )}
          <NavbarItem label="Dashboard">
            <Home className="" />
          </NavbarItem>
          <NavbarItem label="Permissons">
            <Lock className="" />
          </NavbarItem>

          <NavbarItem label="Active Item" active>
            <FileText className="" />
          </NavbarItem>

          <NavbarItem label="Admin Settinds">
            <Settings2 className="" />
          </NavbarItem>

          <NavbarItem label="Permissons">
            <BarChart3 className="" />
          </NavbarItem>
        </NavbarMainItems>
        {/* Bottom Section: User & Logout */}
        <BottomNavItems>
          <NavbarItem label="Dashboard">
            <User2 className="" />
          </NavbarItem>
        </BottomNavItems>
      </NavbarContent>
    </Navbar>
  );
}
