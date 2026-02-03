import type { Metadata } from "next";
import React from "react";
//import { InfiniteBoxCarousel } from "@/registry/default/ui/sidescroller";
import { Container } from "@/registry/default/components/container/container";
import { TypingText } from "@/registry/default/ui/typing-text";
//import { TwicImg } from "@twicpics/components/react";
import AntigravityScene from "@/components/antigravity-scene";
import SiteHero from "@/components/site-hero";
import { Features2 } from "../../../components/home/features2";
import { siteConfig } from "@/config/site";
//import { Feature166 } from "../../../components/home/section_facts";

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
      {/* Hero + AntigravityScene Block - 100vh scrollable */}
      <div className="relative h-[99vh] -mt-24 w-full overflow-hidden">
        <AntigravityScene />
        <div className="relative -z-10 h-[95vh] flex items-center">
          <SiteHero />
        </div>
      </div>

      <section className="-mt-12 pb-32">
        <Container>
          <div className="aspect-video rounded-2xl dark:bg-neutral-900 border border-neutral-700/70"></div>
        </Container>
      </section>

      <section className="-mt-14 pb-32">
        <Container className='"min-h-screen flex items-center justify-center"'>
          <Features2 />
        </Container>
      </section>

      <section className="relativepy-16">
        <div className="">{/* <InfiniteBoxCarousel /> */}</div>
      </section>

      {/* <Container>
        <Feature166 />
      </Container> */}

      <Container>
        <div className="flex w-1/2 xl:w-5/12 h-60">
          <TypingText
            text="Token UI evolving the UI/DX for the Agentic first era"
            className="text-4xl font-stretch-110%"
            speed={40}
            showCursor={false}
            cursorClassName="_"
          />
        </div>
      </Container>
    </>
  );
}
