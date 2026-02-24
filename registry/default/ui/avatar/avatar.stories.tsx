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
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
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

export const Radix: StoryObj = {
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
