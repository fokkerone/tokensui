import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Select as BaseSelect,
  SelectTrigger as BaseSelectTrigger,
  SelectValue as BaseSelectValue,
  SelectContent as BaseSelectContent,
  SelectItem as BaseSelectItem,
} from "./base";
import {
  Select as RadixSelect,
  SelectTrigger as RadixSelectTrigger,
  SelectValue as RadixSelectValue,
  SelectContent as RadixSelectContent,
  SelectItem as RadixSelectItem,
} from "./radix";

const meta = {
  title: "UI/Select",
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <BaseSelect>
      <BaseSelectTrigger className="w-[200px]">
        <BaseSelectValue placeholder="Select fruit..." />
      </BaseSelectTrigger>
      <BaseSelectContent>
        <BaseSelectItem value="apple">Apple</BaseSelectItem>
        <BaseSelectItem value="banana">Banana</BaseSelectItem>
        <BaseSelectItem value="cherry">Cherry</BaseSelectItem>
      </BaseSelectContent>
    </BaseSelect>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <RadixSelect>
      <RadixSelectTrigger className="w-[200px]">
        <RadixSelectValue placeholder="Select fruit..." />
      </RadixSelectTrigger>
      <RadixSelectContent>
        <RadixSelectItem value="apple">Apple</RadixSelectItem>
        <RadixSelectItem value="banana">Banana</RadixSelectItem>
        <RadixSelectItem value="cherry">Cherry</RadixSelectItem>
      </RadixSelectContent>
    </RadixSelect>
  ),
};
