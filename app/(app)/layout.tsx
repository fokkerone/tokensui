import { CookieConsent } from "@/registry/default/components/cookielaw/cookie-consent";
import { Header } from "@/components/layout/header";
import { SiteFooter } from "@/components/site-footer";

interface AppLayoutProps {
  children: React.ReactNode;
}

export default function AppLayout({ children }: AppLayoutProps) {
  return (
    <div
      vaul-drawer-wrapper="true"
      className="relative flex min-h-screen flex-col bg-background isolate"
    >
      <div className="border-border/40 dark:border-border">
        <Header />
        <main className="flex-1">{children}</main>
        <CookieConsent variant="default" />
        <SiteFooter />
      </div>
    </div>
  );
}
