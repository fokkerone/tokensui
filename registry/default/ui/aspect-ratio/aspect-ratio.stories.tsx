import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { AspectRatio as BaseAspectRatio } from "./base";
import { AspectRatio as RadixAspectRatio } from "./radix";

const meta = {
  title: "UI/Aspect Ratio",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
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

export const Radix: StoryObj = {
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
