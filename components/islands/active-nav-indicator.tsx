"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Invisible Client Island that highlights the active navigation link
 * Uses data attributes to find and style the current page link
 */
export function ActiveNavIndicator() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname) return;

    // Remove active styles from all nav links
    document.querySelectorAll("[data-nav-href]").forEach((link) => {
      link.classList.remove("text-foreground");
      link.classList.add("text-foreground/60");
    });

    // Find and highlight the active link
    // Check for exact match first, then prefix match
    let activeLink = document.querySelector(`[data-nav-href="${pathname}"]`);

    if (!activeLink && pathname !== "/") {
      // Try prefix matching for nested routes
      document.querySelectorAll("[data-nav-href]").forEach((link) => {
        const href = link.getAttribute("data-nav-href");
        if (href && href !== "/" && pathname.startsWith(href)) {
          activeLink = link;
        }
      });
    }

    if (activeLink) {
      activeLink.classList.add("text-foreground");
      activeLink.classList.remove("text-foreground/60");
    }
  }, [pathname]);

  // This component renders nothing - it's just for the side effect
  return null;
}
