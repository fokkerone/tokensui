"use client";

import { BlocksSuggestion } from "@/components/blocks-suggest";
import { PageScrollTop } from "@/components/page-scrolltop";
import { Container } from "@/registry/default/components/container/container";

export default function BlocksLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <main>
        <Container className="">{children}</Container>
        <BlocksSuggestion />
      </main>
      <PageScrollTop />
    </div>
  );
}
