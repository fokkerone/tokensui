"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/registry/default/ui/button/base";
import { Container } from "@/registry/default/components/container/container";

export function HomeCta() {
  return (
    <section className="py-24">
      <Container>
        <div className="relative rounded-3xl border border-border/60 bg-card overflow-hidden px-8 py-16 text-center">
          {/* Subtle grid pattern */}
          <div
            className="absolute inset-0 opacity-[0.03] dark:opacity-[0.06]"
            style={{
              backgroundImage: `linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)`,
              backgroundSize: "40px 40px",
            }}
          />

          {/* Glow effect */}
          <div className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-foreground/20 to-transparent" />

          <div className="relative max-w-2xl mx-auto">
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight">
              Start building today
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Free, open source, and built to last. Copy the components you
              need and ship faster without the overhead of a design system.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                size="lg"
                className="rounded-full px-8 gap-2"
                render={() => (
                  <Link href="/docs/installation">
                    Get Started <ArrowRight className="size-4" />
                  </Link>
                )}
              />
              <Button
                variant="ghost"
                size="lg"
                className="rounded-full px-8"
                render={() => (
                  <Link href="/blocks">Browse Blocks</Link>
                )}
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
