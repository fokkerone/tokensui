import Link from "next/link";
import { cn } from "@/registry/default/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { sitemapConfig } from "@/config/sitemap";
import { MainNavItem } from "@/config/types";
import { ActiveNavIndicator } from "@/components/islands/active-nav-indicator";

/**
 * Server-side rendered main navigation
 * Active state highlighting is handled by a client island
 */
export function ServerMainNav() {
  return (
    <div className="items-center justify-center mr-4 hidden lg:flex">
      <nav className="flex items-center gap-4 text-sm font-medium xl:gap-6">
        {sitemapConfig.mainNav.map((item: MainNavItem) => (
          <Link
            key={item.href}
            href={item.href || "#"}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noopener noreferrer" : undefined}
            data-nav-href={item.href}
            className={cn(
              "relative transition-colors hover:text-foreground/80 inline-flex items-center gap-1 text-foreground/60",
            )}
          >
            {item.title}
            {item.external && <ArrowUpRight className="size-3.5 opacity-60" />}
          </Link>
        ))}
      </nav>
      {/* Client Island for active state */}
      <ActiveNavIndicator />
    </div>
  );
}
