import Link from "next/link";
import { cn } from "@/registry/default/lib/utils";
import { Badge } from "@/registry/default/ui/badge/base";
import { type SitemapConfig } from "@/config/sitemap";
import { SidebarNavItem } from "@/config/types";

export interface StaticSidebarNavProps {
  config: SitemapConfig;
}

export function StaticSidebarNav({ config }: StaticSidebarNavProps) {
  const items = config.docsNav;

  return items.length ? (
    <div className="w-full space-y-1">
      {items.map((section, sectionIndex) => (
        <details key={sectionIndex} open className="group">
          <summary className="cursor-pointer list-none py-2 text-sm font-semibold hover:text-foreground/80 select-none">
            {section.title}
          </summary>

          {section.items && section.items.length > 0 && (
            <div className="pb-4 space-y-1">
              {section.items.map((item, itemIndex) => (
                <SidebarNavLink key={itemIndex} item={item} />
              ))}
            </div>
          )}
        </details>
      ))}
    </div>
  ) : null;
}

interface SidebarNavLinkProps {
  item: SidebarNavItem;
}

function SidebarNavLink({ item }: SidebarNavLinkProps) {
  if (item.disabled) {
    return (
      <div className="relative flex w-full items-center px-0 gap-2 py-1 font-normal cursor-not-allowed opacity-60 text-foreground/60">
        {item.title}
      </div>
    );
  }

  return (
    <Link
      href={item.href || "#"}
      target={item.external ? "_blank" : undefined}
      rel={item.external ? "noopener noreferrer" : undefined}
      className="relative transition-colors flex w-full items-center px-0 gap-2 py-1 font-normal text-foreground hover:text-primary"
    >
      {item.title}
      {item.label && (
        <Badge variant="success" size="sm" appearance="light">
          {item.label}
        </Badge>
      )}
      {item.new && (
        <Badge variant="success" size="sm" appearance="light">
          New
        </Badge>
      )}
    </Link>
  );
}
