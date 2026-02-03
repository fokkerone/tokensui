"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Invisible Client Island that highlights the active sidebar link
 * and opens the corresponding details element
 */
export function SidebarActiveHighlight() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    // Remove active styles from all links
    document.querySelectorAll("[data-sidebar-href]").forEach((link) => {
      link.classList.remove("text-primary", "font-semibold");
      link.classList.add("text-muted-foreground");
    });

    // Find and highlight the active link
    const activeLink = document.querySelector(
      `[data-sidebar-href="${pathname}"]`,
    );
    if (activeLink) {
      activeLink.classList.add("text-primary", "font-semibold");
      activeLink.classList.remove("text-muted-foreground");

      // Open parent details elements
      let parent = activeLink.parentElement;
      while (parent) {
        if (parent.tagName === "DETAILS") {
          parent.setAttribute("open", "");
        }
        parent = parent.parentElement;
      }

      // Scroll the active link into view (with some delay for DOM to settle)
      setTimeout(() => {
        activeLink.scrollIntoView({ block: "center", behavior: "smooth" });
      }, 100);
    }
  }, [pathname]);

  // This component renders nothing - it's just for the side effect
  return null;
}
