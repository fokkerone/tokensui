"use client";

import { CommandMenu } from "@/components/command-menu";

interface CommandMenuIslandProps {
  className?: string;
}

/**
 * Client Island for the command menu / search functionality
 * Handles Cmd+K keyboard shortcut and search dialog
 */
export function CommandMenuIsland({ className }: CommandMenuIslandProps) {
  return (
    <div className="hidden md:block">
      <CommandMenu className={className} />
    </div>
  );
}
