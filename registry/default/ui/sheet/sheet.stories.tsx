import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../button/base";
import {
  Sheet as BaseSheet,
  SheetTrigger as BaseSheetTrigger,
  SheetContent as BaseSheetContent,
  SheetHeader as BaseSheetHeader,
  SheetTitle as BaseSheetTitle,
  SheetDescription as BaseSheetDescription,
} from "./base";
import {
  Sheet as RadixSheet,
  SheetTrigger as RadixSheetTrigger,
  SheetContent as RadixSheetContent,
  SheetHeader as RadixSheetHeader,
  SheetTitle as RadixSheetTitle,
  SheetDescription as RadixSheetDescription,
} from "./radix";

const meta = {
  title: "UI/Sheet",
  component: RadixSheet,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixSheet>;

export default meta;

type Story = StoryObj<typeof RadixSheet>;

export const Playground: Story = {
  render: () => (
    <RadixSheet>
      <RadixSheetTrigger asChild>
        <Button variant="outline">Open Sheet</Button>
      </RadixSheetTrigger>
      <RadixSheetContent side="right">
        <RadixSheetHeader>
          <RadixSheetTitle>Sheet Title</RadixSheetTitle>
          <RadixSheetDescription>Sheet content slides in from the right.</RadixSheetDescription>
        </RadixSheetHeader>
        <p className="text-sm text-muted-foreground p-4">Sheet content here.</p>
      </RadixSheetContent>
    </RadixSheet>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseSheet>
      <BaseSheetTrigger render={<Button variant="outline">Open Base Sheet</Button>} />
      <BaseSheetContent>
        <BaseSheetHeader>
          <BaseSheetTitle>Base UI Sheet</BaseSheetTitle>
          <BaseSheetDescription>Sheet built with Base UI.</BaseSheetDescription>
        </BaseSheetHeader>
        <p className="text-sm text-muted-foreground p-4">Sheet content here.</p>
      </BaseSheetContent>
    </BaseSheet>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixSheet>
      <RadixSheetTrigger asChild>
        <Button variant="outline">Open Radix Sheet</Button>
      </RadixSheetTrigger>
      <RadixSheetContent>
        <RadixSheetHeader>
          <RadixSheetTitle>Radix UI Sheet</RadixSheetTitle>
          <RadixSheetDescription>Sheet built with Radix UI.</RadixSheetDescription>
        </RadixSheetHeader>
        <p className="text-sm text-muted-foreground p-4">Sheet content here.</p>
      </RadixSheetContent>
    </RadixSheet>
  ),
};
