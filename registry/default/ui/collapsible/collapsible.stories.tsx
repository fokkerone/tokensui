import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../button/base";
import { ChevronsUpDown } from "lucide-react";
import {
  Collapsible as BaseCollapsible,
  CollapsibleTrigger as BaseCollapsibleTrigger,
  CollapsiblePanel as BaseCollapsiblePanel,
} from "./base";
import {
  Collapsible as RadixCollapsible,
  CollapsibleTrigger as RadixCollapsibleTrigger,
  CollapsibleContent as RadixCollapsibleContent,
} from "./radix";

const meta = {
  title: "UI/Collapsible",
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <BaseCollapsible className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">Base UI Collapsible</h4>
        <BaseCollapsibleTrigger render={<Button variant="ghost" size="icon"><ChevronsUpDown className="size-4" /></Button>} />
      </div>
      <div className="rounded-md border px-4 py-3 text-sm">Always visible</div>
      <BaseCollapsiblePanel>
        <div className="rounded-md border px-4 py-3 text-sm">Hidden content 1</div>
        <div className="rounded-md border px-4 py-3 text-sm mt-2">Hidden content 2</div>
      </BaseCollapsiblePanel>
    </BaseCollapsible>
  ),
};

export const Radix: StoryObj = {
  render: () => (
    <RadixCollapsible className="w-full max-w-sm space-y-2">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold">Radix UI Collapsible</h4>
        <RadixCollapsibleTrigger asChild>
          <Button variant="ghost" size="icon"><ChevronsUpDown className="size-4" /></Button>
        </RadixCollapsibleTrigger>
      </div>
      <div className="rounded-md border px-4 py-3 text-sm">Always visible</div>
      <RadixCollapsibleContent>
        <div className="rounded-md border px-4 py-3 text-sm">Hidden content 1</div>
        <div className="rounded-md border px-4 py-3 text-sm mt-2">Hidden content 2</div>
      </RadixCollapsibleContent>
    </RadixCollapsible>
  ),
};
