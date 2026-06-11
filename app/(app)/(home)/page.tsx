import type { Metadata } from "next";
import React from "react";
import { Container } from "@/registry/default/components/container/container";
import AntigravityScene from "@/components/antigravity-scene";
import SiteHero from "@/components/site-hero";
import { HomeStats } from "@/components/home/home-stats";
import { HomeBlocksShowcase } from "@/components/home/home-blocks-showcase";
import { HomeFeatures } from "@/components/home/home-features";
import { HomeCta } from "@/components/home/home-cta";
import { siteConfig } from "@/config/site";

export const metadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
  openGraph: {
    title: siteConfig.name,
    description: siteConfig.description,
    type: "website",
    url: siteConfig.url,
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
    images: [siteConfig.ogImage],
  },
};

export default function Page() {
  return (
    <>
      {/* Hero + AntigravityScene — full viewport */}
      <div className="relative h-[99vh] max-h-[900px] -mt-24 w-full overflow-hidden">
        <AntigravityScene />
        <div className="relative -z-10 h-[95vh] flex items-center">
          <SiteHero />
        </div>
      </div>

      {/* Stats strip */}
      <HomeStats />

      {/* Component preview placeholder */}
      <section className="py-16">
        <Container>
          <div className="aspect-video rounded-2xl dark:bg-neutral-900 bg-neutral-100 border border-border/60 overflow-hidden flex items-center justify-center">
            <span className="text-sm text-muted-foreground">
              Component Preview
            </span>
          </div>
        </Container>
      </section>

      {/* Blocks showcase grid */}
      <HomeBlocksShowcase />

      {/* Features grid */}
      <HomeFeatures />

      {/* Final CTA */}
      <HomeCta />
    </>
  );
}
