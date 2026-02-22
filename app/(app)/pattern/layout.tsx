"use client";

import { Container } from "@/registry/default/components/container/container";
import { PageScrollTop } from "@/components/page-scrolltop";

export default function PatternLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <main>
        <Container>{children}</Container>
      </main>
      <PageScrollTop />
    </div>
  );
}
