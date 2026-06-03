import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Avatar as BaseAvatar,
  AvatarImage as BaseAvatarImage,
  AvatarFallback as BaseAvatarFallback,
} from "./base";
import {
  Avatar as RadixAvatar,
  AvatarImage as RadixAvatarImage,
  AvatarFallback as RadixAvatarFallback,
} from "./radix";

const meta = {
  title: "UI/Avatar",
  component: RadixAvatar,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixAvatar>;

export default meta;

type Story = StoryObj<typeof RadixAvatar>;

export const Playground: Story = {
  render: () => (
    <div className="flex gap-4">
      <RadixAvatar>
        <RadixAvatarImage src="https://github.com/shadcn.png" alt="Avatar" />
        <RadixAvatarFallback>CN</RadixAvatarFallback>
      </RadixAvatar>
      <RadixAvatar>
        <RadixAvatarFallback>JD</RadixAvatarFallback>
      </RadixAvatar>
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="flex gap-4">
      <BaseAvatar>
        <BaseAvatarImage src="https://github.com/shadcn.png" alt="Avatar" />
        <BaseAvatarFallback>CN</BaseAvatarFallback>
      </BaseAvatar>
      <BaseAvatar>
        <BaseAvatarFallback>JD</BaseAvatarFallback>
      </BaseAvatar>
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="flex gap-4">
      <RadixAvatar>
        <RadixAvatarImage src="https://github.com/shadcn.png" alt="Avatar" />
        <RadixAvatarFallback>CN</RadixAvatarFallback>
      </RadixAvatar>
      <RadixAvatar>
        <RadixAvatarFallback>JD</RadixAvatarFallback>
      </RadixAvatar>
    </div>
  ),
};
