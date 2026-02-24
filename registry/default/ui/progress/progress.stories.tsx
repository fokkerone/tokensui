import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Progress as BaseProgress } from "./base";
import { Progress as RadixProgress } from "./radix";

const meta = {
  title: "UI/Progress",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <BaseProgress value={25} />
      <BaseProgress value={50} />
      <BaseProgress value={75} />
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="flex flex-col gap-4 w-full max-w-md">
      <RadixProgress value={25} />
      <RadixProgress value={50} />
      <RadixProgress value={75} />
    </div>
  ),
};
