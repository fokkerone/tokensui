import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Badge as BaseBadge } from "./base";
import { Badge as RadixBadge } from "./radix";

const meta = {
  title: "UI/Badge",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <BaseBadge variant="primary">Primary</BaseBadge>
      <BaseBadge variant="secondary">Secondary</BaseBadge>
      <BaseBadge variant="success">Success</BaseBadge>
      <BaseBadge variant="warning">Warning</BaseBadge>
      <BaseBadge variant="info">Info</BaseBadge>
      <BaseBadge variant="destructive">Destructive</BaseBadge>
      <BaseBadge variant="outline">Outline</BaseBadge>
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <RadixBadge variant="primary">Primary</RadixBadge>
      <RadixBadge variant="secondary">Secondary</RadixBadge>
      <RadixBadge variant="success">Success</RadixBadge>
      <RadixBadge variant="warning">Warning</RadixBadge>
      <RadixBadge variant="info">Info</RadixBadge>
      <RadixBadge variant="destructive">Destructive</RadixBadge>
      <RadixBadge variant="outline">Outline</RadixBadge>
    </div>
  ),
};

export const Appearances: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-4">
      {(["default", "light", "outline", "ghost"] as const).map((appearance) => (
        <div key={appearance}>
          <p className="text-sm font-medium text-muted-foreground mb-2 capitalize">{appearance}</p>
          <div className="flex flex-wrap gap-2">
            {(["primary", "secondary", "success", "warning", "info", "destructive"] as const).map((variant) => (
              <RadixBadge key={variant} variant={variant} appearance={appearance}>{variant}</RadixBadge>
            ))}
          </div>
        </div>
      ))}
    </div>
  ),
};

export const Sizes: StoryObj = {
  render: () => (
    <div className="flex flex-wrap items-center gap-2">
      <RadixBadge size="xs">Extra Small</RadixBadge>
      <RadixBadge size="sm">Small</RadixBadge>
      <RadixBadge size="md">Medium</RadixBadge>
      <RadixBadge size="lg">Large</RadixBadge>
      <RadixBadge size="xl">Extra Large</RadixBadge>
    </div>
  ),
};
