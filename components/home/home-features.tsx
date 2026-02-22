import { Container } from "@/registry/default/components/container/container";
import { Coins, Copy, GitFork, Layers, Palette, Zap } from "lucide-react";

const features = [
  {
    icon: Coins,
    title: "Design Token System",
    description:
      "Built around DTCG-compliant design tokens. Every spacing, color and typography decision is token-driven for true consistency across your design system.",
  },
  {
    icon: GitFork,
    title: "Unified Radix + Base UI",
    description:
      "One library, two UI primitives. Mix and match Radix UI and Base UI components within the same project — same token system, same DX.",
  },
  {
    icon: Copy,
    title: "Copy & Paste Ready",
    description:
      "No black-box npm packages. Every component is a file you own. Copy it, adapt it, ship it — full source code included.",
  },
  {
    icon: Palette,
    title: "Tailwind v4 Native",
    description:
      "Built from the ground up for Tailwind CSS v4. Leverage CSS-first configuration, cascade layers, and the new P3 color space.",
  },
  {
    icon: Layers,
    title: "Motion & 3D Effects",
    description:
      "Animated components powered by Motion (Framer Motion) and Three.js. Smooth transitions, magnetic particles, and interactive 3D scenes.",
  },
  {
    icon: Zap,
    title: "Next.js & React 19",
    description:
      "Optimized for the modern stack: Next.js 15+, React 19, Server Components, and Partial Prerendering out of the box.",
  },
];

export function HomeFeatures() {
  return (
    <section className="py-24 bg-muted/30">
      <Container>
        <div className="mb-14 text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3">
            Why Token UI
          </p>
          <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
            Built for the agentic era
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A next-generation UI library that puts design tokens, developer
            experience, and visual quality first.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="rounded-2xl border border-border/60 bg-card p-6 hover:border-border hover:shadow-sm transition-all duration-200"
              >
                <div className="mb-4 inline-flex rounded-xl border border-border/60 bg-muted p-2.5">
                  <Icon className="size-5 text-foreground" />
                </div>
                <h3 className="font-semibold text-base mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
