import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Mail } from "lucide-react";
import { InputGroup as BaseInputGroup } from "./base";
import { InputGroup as RadixInputGroup } from "./radix";
import { Input } from "../input/base";

const meta = {
  title: "UI/Input Group",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <div className="w-full max-w-sm">
      <BaseInputGroup>
        <Mail className="size-4 text-muted-foreground ml-3" />
        <Input placeholder="Base UI Input Group" />
      </BaseInputGroup>
    </div>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <div className="w-full max-w-sm">
      <RadixInputGroup>
        <Mail className="size-4 text-muted-foreground ml-3" />
        <Input placeholder="Radix UI Input Group" />
      </RadixInputGroup>
    </div>
  ),
};
