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
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <BaseHoverCard>
      <BaseHoverCardTrigger render={<a href="#" className="text-sm underline">Hover me (Base)</a>} />
      <BaseHoverCardContent className="w-64">
        <p className="text-sm">Base UI hover card content.</p>
      </BaseHoverCardContent>
    </BaseHoverCard>
  ),
};

export const Radix: StoryObj = {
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
