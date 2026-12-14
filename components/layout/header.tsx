"use client";

import { useCallback } from "react";
import Logo from "@/assets/svg/logo";
import { Container } from "@/registry/default/components/container/container";
import { Search, ShoppingBag, User } from "lucide-react";
import { useTheme } from "next-themes";
import { CommandMenu } from "@/components/command-menu";
import { FullscreenMegaMenu } from "./megamenu";
import { ThemeToggleButton, useThemeTransition } from "./theme-toggle";
import { ThemeSwitcher } from "./theme-switcher";
import { Navigation, useNavigation } from "./nav";

const navItems = [
  { label: "Components", href: "/components", hasMegaMenu: true },
  { label: "Pattern", href: "/pattern" },
  { label: "Blocks", href: "/blocks" },
  { label: "Examples", href: "/examples" },
  { label: "Docs", href: "/docs" },
  { label: "Tokens", href: "/tokens" },
  { label: "LLM Wiki", href: "/wiki" },
];

function HeaderContent() {
  const { megaMenuOpen } = useNavigation();
  const { setTheme, theme } = useTheme();
  const { startTransition } = useThemeTransition();

  const handleThemeToggle = useCallback(() => {
    const newMode = theme === "dark" ? "light" : "dark";
    startTransition(() => {
      setTheme(newMode);
    });
  }, [theme, setTheme, startTransition]);

  return (
    <Container>
      <Navigation.Content>
        {/* Logo */}
        <Navigation.Brand href="/">
          <Logo
            className={
              megaMenuOpen
                ? "fill-primary"
                : "text-background/80 hover:text-background"
            }
          />
        </Navigation.Brand>

        {/* Desktop Navigation */}
        <Navigation.Desktop>
          {navItems.map((item, index) => (
            <Navigation.Item
              key={item.label}
              href={item.href}
              index={index}
              hasMegaMenu={item.hasMegaMenu}
            >
              {item.label}
            </Navigation.Item>
          ))}

          <Navigation.Divider />

          <Navigation.Icons>
            <Navigation.IconButton ariaLabel="Konto">
              <User className="w-5 h-5" />
            </Navigation.IconButton>

            <CommandMenu
              className={`p-2.5 transition-colors text-background/70 hover:text-background ${
                megaMenuOpen
                  ? "text-primary"
                  : "text-background/80 hover:text-background"
              }`}
            />

            <ThemeSwitcher />

            <ThemeToggleButton
              theme={theme as "light" | "dark"}
              onClick={handleThemeToggle}
              variant="polygon"
              start="center"
            />

            <Navigation.CartIcon count={2} ariaLabel="Warenkorb">
              <ShoppingBag className="w-5 h-5" />
            </Navigation.CartIcon>
          </Navigation.Icons>
        </Navigation.Desktop>

        {/* Mobile Navigation */}
        <Navigation.Mobile>
          <Navigation.MobileIcon ariaLabel="Suche">
            <Search className="w-5 h-5" />
          </Navigation.MobileIcon>

          <Navigation.MobileIcon ariaLabel="Warenkorb" badge={2}>
            <ShoppingBag className="w-5 h-5" />
          </Navigation.MobileIcon>

          <Navigation.Trigger />
        </Navigation.Mobile>
      </Navigation.Content>
    </Container>
  );
}

function MobileDrawerContent() {
  return (
    <div className="pt-28 px-8">
      <nav className="space-y-2">
        {navItems.map((item, index) => (
          <Navigation.MobileItem
            key={item.label}
            href={item.href}
            index={index}
          >
            {item.label}
          </Navigation.MobileItem>
        ))}
      </nav>
    </div>
  );
}

export function Header() {
  return (
    <Navigation>
      <Navigation.Header>
        <HeaderContent />
      </Navigation.Header>

      {/* Fullscreen Mega Menu */}
      <Navigation.MegaMenu>
        <FullscreenMegaMenu />
      </Navigation.MegaMenu>

      {/* Mobile Drawer */}
      <Navigation.MobileDrawer>
        <MobileDrawerContent />
      </Navigation.MobileDrawer>

      {/* Spacer for content */}
      <div className="h-24" />
    </Navigation>
  );
}
