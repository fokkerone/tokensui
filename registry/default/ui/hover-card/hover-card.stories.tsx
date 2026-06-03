import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  HoverCard as BaseHoverCard,
  HoverCardTrigger as BaseHoverCardTrigger,
  HoverCardContent as BaseHoverCardContent,
} from "./base";
import {
  HoverCard as RadixHoverCard,
  HoverCardTrigger as RadixHoverCardTrigger,
  HoverCardContent as RadixHoverCardContent,
} from "./radix";

const meta = {
  title: "UI/Hover Card",
  component: RadixHoverCard,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixHoverCard>;

export default meta;

type Story = StoryObj<typeof RadixHoverCard>;

export const Playground: Story = {
  render: () => (
    <RadixHoverCard>
      <RadixHoverCardTrigger asChild>
        <a href="#" className="text-sm underline">Hover over this link</a>
      </RadixHoverCardTrigger>
      <RadixHoverCardContent className="w-64">
        <div className="space-y-1">
          <h4 className="text-sm font-semibold">Hover Card Title</h4>
          <p className="text-sm text-muted-foreground">Additional information shown on hover.</p>
        </div>
      </RadixHoverCardContent>
    </RadixHoverCard>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseHoverCard>
      <BaseHoverCardTrigger render={<a href="#" className="text-sm underline">Hover me (Base)</a>} />
      <BaseHoverCardContent className="w-64">
        <p className="text-sm">Base UI hover card content.</p>
      </BaseHoverCardContent>
    </BaseHoverCard>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixHoverCard>
      <RadixHoverCardTrigger asChild>
        <a href="#" className="text-sm underline">Hover me (Radix)</a>
      </RadixHoverCardTrigger>
      <RadixHoverCardContent className="w-64">
        <p className="text-sm">Radix UI hover card content.</p>
      </RadixHoverCardContent>
    </RadixHoverCard>
  ),
};
