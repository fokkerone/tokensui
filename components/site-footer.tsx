import Link from "next/link";
import Logo from "@/assets/svg/logo";

import { Container } from "@/registry/default/components/container/container";
import { blocksConfig } from "@/config/blocks";

interface MenuItem {
  title: string;
  links: {
    text: string;
    url: string;
  }[];
}

interface FooterProps {
  logo?: {
    url: string;
    src: string;
    alt: string;
    title: string;
  };
  tagline?: string;
  menuItems?: MenuItem[];
  copyright?: string;
  bottomLinks?: {
    text: string;
    url: string;
  }[];
}

const SiteFooter = ({
  menuItems = [
    {
      title: "Components",
      links: [
        { text: "Unified", url: "/docs" },
        { text: "Radix", url: "/docs" },
        { text: "Base", url: "/docs" },
        { text: "Animated", url: "/docs" },
      ],
    },
    {
      title: "Blocks",
      links: [
        { text: "Charts", url: "/blocks/charts" },
        { text: "Marketing", url: "/blocks/marketing" },
        { text: "Ecommerce", url: "/blocks/ecommerce" },
        { text: "Application", url: "/blocks/application" },
      ],
    },
    {
      title: "Examples",
      links: [
        { text: "Help", url: "#" },
        { text: "Sales", url: "#" },
        { text: "Advertise", url: "#" },
      ],
    },

    {
      title: "Docs",
      links: [
        { text: "Twitter", url: "#" },
        { text: "Instagram", url: "#" },
        { text: "LinkedIn", url: "#" },
      ],
    },
  ],
  copyright = "© 2025 TOUI.dev. All rights reserved.",
  bottomLinks = [
    { text: "Terms and Conditions", url: "#" },
    { text: "Privacy Policy", url: "#" },
  ],
}: FooterProps) => {
  return (
    <section className="py-32">
      <Container>
        <footer>
          <div className="grid gap-8 lg:grid-cols-6">
            <div className="col-span-2 mb-8 lg:mb-0">
              <div className="flex items-center gap-2 lg:justify-start mb-4">
                <Logo className="h-6" />
                <span className="text-lg font-bold leading-tight">
                  Token UI
                </span>
              </div>
              <p className="mt-2 text-sm">
                Open-source, copy-and-paste components, Blocks and templates
                built with Base UI and Radix UI, using design tokens and editor
                for consistent, scalable design.
              </p>
            </div>
            {menuItems.map((section, sectionIdx) => (
              <div key={sectionIdx}>
                <h3 className="mb-4 font-bold">{section.title}</h3>
                <ul className="text-muted-foreground space-y-4">
                  {section.links.map((link, linkIdx) => (
                    <li
                      key={linkIdx}
                      className="hover:text-primary font-medium"
                    >
                      <a href={link.url}>{link.text}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Blocks Section */}
          <div className="mt-16 border-t pt-8">
            <h3 className="mb-6 text-lg font-bold">Blocks</h3>
            <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {blocksConfig
                .filter((primary) => primary.published)
                .map((primary) => (
                  <div key={primary.slug}>
                    <h4 className="mb-3 font-semibold">
                      <Link href={`/blocks/${primary.slug}g`}>
                        {primary.title}
                      </Link>
                    </h4>
                    <ul className="text-muted-foreground space-y-2 text-sm">
                      {primary.sub
                        ?.filter((secondary) => secondary.published)
                        .map((secondary) => (
                          <li
                            key={secondary.slug}
                            className="hover:text-primary"
                          >
                            <Link
                              href={`/blocks/${primary.slug}/${secondary.slug}`}
                            >
                              {secondary.title}
                            </Link>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
            </div>
          </div>

          {/* Separator */}
          <div className="text-muted-foreground mt-24 flex flex-col justify-between gap-4 border-t pt-8 text-sm font-medium md:flex-row md:items-center">
            <p>{copyright}</p>
            <ul className="flex gap-4">
              {bottomLinks.map((link, linkIdx) => (
                <li key={linkIdx} className="hover:text-primary underline">
                  <a href={link.url}>{link.text}</a>
                </li>
              ))}
            </ul>
          </div>
        </footer>
      </Container>
    </section>
  );
};

export { SiteFooter };
