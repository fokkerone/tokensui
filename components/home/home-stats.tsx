import { Container } from "@/registry/default/components/container/container";

const stats = [
  { value: "200+", label: "Components" },
  { value: "50+", label: "Blocks" },
  { value: "2", label: "UI Libraries" },
  { value: "Free", label: "Open Source" },
];

export function HomeStats() {
  return (
    <section className="border-y border-border/50">
      <Container>
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-border/50">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center py-8 px-6 gap-1"
            >
              <span className="text-3xl lg:text-4xl font-bold tracking-tight">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
