import { ThemeRollerRuntime } from "@/lib/themeroller/runtime";
import { THEMEROLLER_BOOT_SCRIPT } from "@/lib/themeroller/boot-script";
import { Metadata, Viewport } from "next";
import Script from "next/script";
import { DM_Serif_Display, Geist, Google_Sans, Inter } from "next/font/google";
import { cn } from "@/registry/default/lib/utils";
import { Toaster } from "@/registry/default/ui/sonner";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { META_THEME_COLORS, siteConfig } from "@/config/site";
import { QueryProvider } from "@/providers/query-provider";
import { UiLibraryProvider } from "@/providers/ui-library-provider";
// import { Analytics } from '@/components/analytics';
import GoogleTag from "@/components/google-tag";
import { ThemeProvider } from "@/components/providers";
import "@/styles/globals.css";
import { TwicInstall } from "@twicpics/components/react";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const googleSans = Google_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], variable: "--font-google-sans" });
const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  metadataBase: new URL(siteConfig.url),
  description: siteConfig.description,
  keywords: [
    "Tailwind",
    "Tailwind CSS",
    "Next.js",
    "React",
    "Base UI",
    "Shadcn UI",
    "Blocks",
    "design Tokens",
    "Design Systems",
    "Templates shadcn",
    "shadcn Blocks",
    "Animated Components",
    "ecommerce React",
    "Tanstack Table",
    "React Templates",
    "Next.js Templates",
    "React Components",
    "Motion",
    "Headless Components",
    "Accordion",
    "Alert",
    "Alert Dialog",
    "Aspect Ratio",
    "Avatar",
    "Badge",
    "Breadcrumb",
    "Button",
    "Calendar",
    "Card",
    "Chart",
    "Checkbox",
    "Collapsible",
    "Command",
    "Context Menu",
    "Data Grid",
    "Data Grid Table",
    "Data Grid Drag & Drop",
    "Dialog",
    "Drawer",
    "Dropdown Menu",
    "Form",
    "Hover Card",
    "Input",
    "Input OTP",
    "KBD",
    "Label",
    "List",
    "Menubar",
    "Navigation Menu",
    "Nested Menu",
    "Pagination",
    "Popover",
    "Progress",
    "Radio Group",
    "Resizable",
    "Scroll Area",
    "Scrollspy",
    "React Select",
    "Separator",
    "Scrollspy",
    "Sheet",
    "Skeleton",
    "Slider",
    "Sonner",
    "Spinners",
    "Switch",
    "Table",
    "Tabs",
    "Textarea",
    "Toggle",
    "Toggle Group",
    "Tooltip",
  ],
  authors: [
    {
      name: "Token UI",
      url: "https://toui.dev",
    },
  ],
  creator: "fokker Chartier",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteConfig.url,
    title: siteConfig.name,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: siteConfig.name,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.name,
    description: siteConfig.description,
    images: ["https://toui.dev/brand/logo-default.png"],
    creator: "@toui_dev",
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  themeColor: META_THEME_COLORS.light,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={cn("light", geist.variable, googleSans.variable)} suppressHydrationWarning>
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
          dangerouslySetInnerHTML={{
            __html: `
            try {
              var d = document.documentElement;
              var isDark = localStorage.theme === 'dark' || ((!('theme' in localStorage) || localStorage.theme === 'system') && window.matchMedia('(prefers-color-scheme: dark)').matches);
              d.classList.remove('light', 'dark');
              d.classList.add(isDark ? 'dark' : 'light');
              d.style.colorScheme = isDark ? 'dark' : 'light';
              if (isDark) {
                document.querySelector('meta[name="theme-color"]').setAttribute('content', '${META_THEME_COLORS.dark}')
              }
              var colorTheme = localStorage.getItem('color-theme');
              if (colorTheme && colorTheme !== 'default') {
                d.setAttribute('data-theme', colorTheme);
              }
            } catch (_) {}
          `,
          }}
        />
        <Script id="themeroller-boot" strategy="beforeInteractive" dangerouslySetInnerHTML={{ __html: THEMEROLLER_BOOT_SCRIPT }} />
      </head>
      <body
        className={cn(
          "min-h-screen text-base text-foreground bg-background antialiased font-sans",
          inter.variable,
          googleSans.variable,
          geist.variable,
          dmSerif.variable,
        )}
      >
        <TwicInstall
          // domain is mandatory
          domain="https://toui-dev.twic.pics"
        />
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
          enableColorScheme
        >
          <UiLibraryProvider>
            <QueryProvider>
              <NuqsAdapter>{children}</NuqsAdapter>
              <ThemeRollerRuntime />
              {/* <Analytics /> */}
              <GoogleTag
                GA_ID={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID}
                initialConsent="denied"
              />
              <Toaster />
            </QueryProvider>
          </UiLibraryProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
