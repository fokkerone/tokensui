import Link from "next/link";
import { ArrowRight, BarChart3, CreditCard, LayoutDashboard, Megaphone, ShieldCheck, ShoppingCart } from "lucide-react";
import { Container } from "@/registry/default/components/container/container";
import { cn } from "@/lib/utils";

const categories = [
  {
    title: "Cards",
    description: "Statistic cards, profile cards, pricing and more",
    href: "/blocks/cards",
    icon: CreditCard,
    count: "15+",
    className: "lg:col-span-2",
    accent: "from-blue-500/10 to-indigo-500/10",
    iconColor: "text-blue-500",
  },
  {
    title: "Charts",
    description: "Data visualizations with recharts",
    href: "/blocks/charts",
    icon: BarChart3,
    count: "20+",
    className: "lg:col-span-1",
    accent: "from-violet-500/10 to-purple-500/10",
    iconColor: "text-violet-500",
  },
  {
    title: "Marketing",
    description: "Hero sections, features, testimonials",
    href: "/blocks/marketing",
    icon: Megaphone,
    count: "30+",
    className: "lg:col-span-1",
    accent: "from-emerald-500/10 to-teal-500/10",
    iconColor: "text-emerald-500",
  },
  {
    title: "Application",
    description: "Dashboards, sidebars, data tables",
    href: "/blocks/application",
    icon: LayoutDashboard,
    count: "25+",
    className: "lg:col-span-2",
    accent: "from-orange-500/10 to-amber-500/10",
    iconColor: "text-orange-500",
  },
  {
    title: "Authentication",
    description: "Login, signup, and auth flows",
    href: "/blocks/authentication",
    icon: ShieldCheck,
    count: "10+",
    className: "lg:col-span-1",
    accent: "from-rose-500/10 to-pink-500/10",
    iconColor: "text-rose-500",
  },
  {
    title: "Ecommerce",
    description: "Product pages, carts, and checkout",
    href: "/blocks/ecommerce",
    icon: ShoppingCart,
    count: "15+",
    className: "lg:col-span-2",
    accent: "from-cyan-500/10 to-sky-500/10",
    iconColor: "text-cyan-500",
  },
];

export function HomeBlocksShowcase() {
  return (
    <section className="py-24">
      <Container>
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-3">
              Blocks
            </p>
            <h2 className="text-3xl lg:text-4xl font-bold tracking-tight">
              Ready-made UI Blocks
            </h2>
            <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
              Copy-and-paste blocks for every use case. Built with Radix UI and
              Base UI, styled with Tailwind CSS.
            </p>
          </div>
          <Link
            href="/blocks"
            className="hidden lg:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Browse all <ArrowRight className="size-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Link
                key={cat.title}
                href={cat.href}
                className={cn(
                  "group relative rounded-2xl border border-border/60 bg-card p-6 overflow-hidden",
                  "hover:border-border hover:shadow-sm transition-all duration-200",
                  cat.className
                )}
              >
                {/* Gradient background */}
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                    cat.accent
                  )}
                />

                <div className="relative flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div
                      className={cn(
                        "rounded-xl p-2.5 bg-background border border-border/60",
                        cat.iconColor
                      )}
                    >
                      <Icon className="size-5" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-base">{cat.title}</h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {cat.description}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-medium text-muted-foreground bg-muted rounded-full px-2.5 py-1 shrink-0 ml-3">
                    {cat.count}
                  </span>
                </div>

                <div className="relative mt-5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors">
                  View blocks
                  <ArrowRight className="size-3.5 -translate-x-1 group-hover:translate-x-0 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-6 lg:hidden text-center">
          <Link
            href="/blocks"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
          >
            Browse all blocks <ArrowRight className="size-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
