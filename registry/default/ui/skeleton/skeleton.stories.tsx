import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Skeleton as BaseSkeleton } from "./base";
import { Skeleton as RadixSkeleton } from "./radix";

const meta = {
  title: "UI/Skeleton",
  component: RadixSkeleton,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixSkeleton>;

export default meta;

type Story = StoryObj<typeof RadixSkeleton>;

export const Playground: Story = {
  render: () => <RadixSkeleton className="h-4 w-48" />,
};

export const Base: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-64">
      <BaseSkeleton className="h-4 w-full" />
      <BaseSkeleton className="h-4 w-3/4" />
      <BaseSkeleton className="h-4 w-1/2" />
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="flex flex-col gap-3 w-64">
      <RadixSkeleton className="h-4 w-full" />
      <RadixSkeleton className="h-4 w-3/4" />
      <RadixSkeleton className="h-4 w-1/2" />
    </div>
  ),
};

export const CardSkeleton: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <RadixSkeleton className="h-12 w-12 rounded-full" />
      <div className="flex flex-col gap-2">
        <RadixSkeleton className="h-4 w-[200px]" />
        <RadixSkeleton className="h-4 w-[160px]" />
      </div>
    </div>
  ),
};
