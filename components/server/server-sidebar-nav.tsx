import Link from "next/link";
import { cn } from "@/registry/default/lib/utils";
import { Badge } from "@/registry/default/ui/badge";
import { siteConfig } from "@/config/site";
import { type SitemapConfig } from "@/config/sitemap";
import { SidebarNavItem } from "@/config/types";
import { SidebarActiveHighlight } from "@/components/islands/sidebar-active-highlight";

export interface ServerSidebarNavProps {
  config: SitemapConfig;
}

/**
 * Server-side rendered sidebar navigation using native HTML details/summary
 * Works without JavaScript - accordion functionality via CSS
 */
export function ServerSidebarNav({ config }: ServerSidebarNavProps) {
  const items = config.docsNav;

  return items.length ? (
    <div className="w-full">
      {items.map((item, index) => (
        <details key={index} className="group" open>
          <summary className="cursor-pointer list-none py-2 text-sm font-semibold flex items-center justify-between [&::-webkit-details-marker]:hidden">
            <span>{item.title}</span>
            <svg
              className="h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200 group-open:rotate-180"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="6 9 12 15 18 9" />
            </svg>
          </summary>
          <div className="pb-4">
            {item?.items?.length && (
              <ServerSidebarNavItems items={item.items} />
            )}
          </div>
        </details>
      ))}
      {/* Client Island for active state highlighting */}
      <SidebarActiveHighlight />
    </div>
  ) : null;
}

interface ServerSidebarNavItemsProps {
  items: SidebarNavItem[];
}

function ServerSidebarNavItems({ items }: ServerSidebarNavItemsProps) {
  return items?.length ? (
    <div className="space-y-1">
      {items.map((item, index) => {
        const hasChildren = item.items?.length || item.children?.length;
        const children = item.items || item.children || [];

        if (hasChildren) {
          return (
            <details key={index} className="group/sub">
              <summary className="cursor-pointer list-none py-1 text-sm font-medium flex items-center justify-between [&::-webkit-details-marker]:hidden">
                <span
                  className="flex items-center gap-2"
                  data-sidebar-href={item.href}
                >
                  {item.title}
                  <ItemBadges item={item} />
                </span>
                <svg
                  className="h-3 w-3 shrink-0 text-muted-foreground transition-transform duration-200 group-open/sub:rotate-180"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </summary>
              <div className="ml-4 space-y-1 pt-1">
                {item.href && (
                  <Link
                    href={item.href}
                    className="block py-1 text-sm text-muted-foreground hover:text-foreground"
                    data-sidebar-href={item.href}
                  >
                    Overview
                  </Link>
                )}
                {children.map((child, childIndex) =>
                  child.href && !child.disabled ? (
                    <Link
                      key={childIndex}
                      href={child.href}
                      className="block py-1 text-sm text-muted-foreground hover:text-foreground"
                      data-sidebar-href={child.href}
                      target={child.external ? "_blank" : undefined}
                      rel={child.external ? "noreferrer" : undefined}
                    >
                      <span className="flex items-center justify-between gap-2">
                        {child.title}
                        <ItemBadges item={child} />
                      </span>
                    </Link>
                  ) : (
                    <span
                      key={childIndex}
                      className="block py-1 text-sm text-muted-foreground cursor-not-allowed opacity-60"
                    >
                      {child.title}
                    </span>
                  ),
                )}
              </div>
            </details>
          );
        }

        return item.href && !item.disabled ? (
          <Link
            key={index}
            href={item.href}
            className="relative transition-colors group flex w-full items-center justify-between px-0 gap-2 py-1 text-sm font-normal text-muted-foreground hover:text-foreground"
            data-sidebar-href={item.href}
            target={item.external ? "_blank" : undefined}
            rel={item.external ? "noreferrer" : undefined}
          >
            {item.title}
            <ItemBadges item={item} />
          </Link>
        ) : (
          <span
            key={index}
            className="flex w-full cursor-not-allowed items-center justify-between py-1 text-sm text-muted-foreground opacity-60"
          >
            {item.title}
            <ItemBadges item={item} />
          </span>
        );
      })}
    </div>
  ) : null;
}

function ItemBadges({ item }: { item: SidebarNavItem }) {
  return (
    <>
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
      {item.popular && (
        <Badge variant="info" size="sm" appearance="light">
          Popular
        </Badge>
      )}
      {item.changelog && (
        <Badge variant="primary" size="sm" appearance="light">
          v{siteConfig.version}
        </Badge>
      )}
      {item.premium && (
        <Badge variant="info" size="sm" appearance="light">
          Premium
        </Badge>
      )}
      {item.update && (
        <Badge variant="warning" size="sm" appearance="light">
          Update
        </Badge>
      )}
    </>
  );
}
