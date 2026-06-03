import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Mail } from "lucide-react";
import { InputGroup as BaseInputGroup } from "./base";
import { InputGroup as RadixInputGroup } from "./radix";
import { Input } from "../input/base";

const meta = {
  title: "UI/Input Group",
  component: RadixInputGroup,
  tags: ["autodocs"],
} satisfies Meta<typeof RadixInputGroup>;

export default meta;

type Story = StoryObj<typeof RadixInputGroup>;

export const Playground: Story = {
  render: () => (
    <div className="w-full max-w-sm">
      <RadixInputGroup>
        <Mail className="size-4 text-muted-foreground ml-3" />
        <Input placeholder="Enter your email" />
      </RadixInputGroup>
    </div>
  ),
};

export const Base: Story = {
  render: () => (
    <div className="w-full max-w-sm">
      <BaseInputGroup>
        <Mail className="size-4 text-muted-foreground ml-3" />
        <Input placeholder="Base UI Input Group" />
      </BaseInputGroup>
    </div>
  ),
};

export const Radix: Story = {
  render: () => (
    <div className="w-full max-w-sm">
      <RadixInputGroup>
        <Mail className="size-4 text-muted-foreground ml-3" />
        <Input placeholder="Radix UI Input Group" />
      </RadixInputGroup>
    </div>
  ),
};
