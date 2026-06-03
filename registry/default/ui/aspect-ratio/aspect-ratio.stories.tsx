import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AspectRatio as BaseAspectRatio } from "./base";
import { AspectRatio as RadixAspectRatio } from "./radix";

const meta = {
  title: "UI/Aspect Ratio",
  component: RadixAspectRatio,
  tags: ["autodocs"],
  argTypes: {
    ratio: {
      control: { type: "number", min: 0.1, max: 4, step: 0.1 },
    },
  },
  args: {
    ratio: 16 / 9,
  },
} satisfies Meta<typeof RadixAspectRatio>;

export default meta;

type Story = StoryObj<typeof RadixAspectRatio>;

export const Playground: Story = {
  render: (args) => (
    <div className="w-full max-w-sm">
      <RadixAspectRatio {...args}>
        <div className="flex h-full w-full items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">
          {Math.round((args.ratio ?? 1) * 100) / 100}:1 ratio
        </div>
      </RadixAspectRatio>
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="w-full max-w-sm">
      <BaseAspectRatio ratio={16 / 9}>
        <div className="flex h-full w-full items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">
          16:9 (Base UI)
        </div>
      </BaseAspectRatio>
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="w-full max-w-sm">
      <RadixAspectRatio ratio={16 / 9}>
        <div className="flex h-full w-full items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">
          16:9 (Radix UI)
        </div>
      </RadixAspectRatio>
    </div>
  ),
};
