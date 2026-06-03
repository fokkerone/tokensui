import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../button/base";
import {
  Dialog as BaseDialog,
  DialogTrigger as BaseDialogTrigger,
  DialogContent as BaseDialogContent,
  DialogHeader as BaseDialogHeader,
  DialogTitle as BaseDialogTitle,
  DialogDescription as BaseDialogDescription,
  DialogFooter as BaseDialogFooter,
} from "./base";
import {
  Dialog as RadixDialog,
  DialogTrigger as RadixDialogTrigger,
  DialogContent as RadixDialogContent,
  DialogHeader as RadixDialogHeader,
  DialogTitle as RadixDialogTitle,
  DialogDescription as RadixDialogDescription,
  DialogFooter as RadixDialogFooter,
} from "./radix";

const meta = {
  title: "UI/Dialog",
  component: RadixDialog,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixDialog>;

export default meta;

type Story = StoryObj<typeof RadixDialog>;

export const Playground: Story = {
  render: () => (
    <RadixDialog>
      <RadixDialogTrigger asChild>
        <Button>Open Dialog</Button>
      </RadixDialogTrigger>
      <RadixDialogContent>
        <RadixDialogHeader>
          <RadixDialogTitle>Dialog Title</RadixDialogTitle>
          <RadixDialogDescription>This dialog is built with Radix UI primitives.</RadixDialogDescription>
        </RadixDialogHeader>
        <p className="text-sm text-muted-foreground">Dialog content goes here.</p>
        <RadixDialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Confirm</Button>
        </RadixDialogFooter>
      </RadixDialogContent>
    </RadixDialog>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseDialog>
      <BaseDialogTrigger render={<Button>Open Base Dialog</Button>} />
      <BaseDialogContent>
        <BaseDialogHeader>
          <BaseDialogTitle>Base UI Dialog</BaseDialogTitle>
          <BaseDialogDescription>This dialog is built with Base UI primitives.</BaseDialogDescription>
        </BaseDialogHeader>
        <p className="text-sm text-muted-foreground">Dialog content goes here.</p>
        <BaseDialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Confirm</Button>
        </BaseDialogFooter>
      </BaseDialogContent>
    </BaseDialog>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixDialog>
      <RadixDialogTrigger asChild>
        <Button>Open Radix Dialog</Button>
      </RadixDialogTrigger>
      <RadixDialogContent>
        <RadixDialogHeader>
          <RadixDialogTitle>Radix UI Dialog</RadixDialogTitle>
          <RadixDialogDescription>This dialog is built with Radix UI primitives.</RadixDialogDescription>
        </RadixDialogHeader>
        <p className="text-sm text-muted-foreground">Dialog content goes here.</p>
        <RadixDialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Confirm</Button>
        </RadixDialogFooter>
      </RadixDialogContent>
    </RadixDialog>
  ),
};
