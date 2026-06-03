import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../button/base";
import {
  AlertDialog as BaseAlertDialog,
  AlertDialogTrigger as BaseAlertDialogTrigger,
  AlertDialogContent as BaseAlertDialogContent,
  AlertDialogHeader as BaseAlertDialogHeader,
  AlertDialogTitle as BaseAlertDialogTitle,
  AlertDialogDescription as BaseAlertDialogDescription,
  AlertDialogFooter as BaseAlertDialogFooter,
  AlertDialogAction as BaseAlertDialogAction,
  AlertDialogCancel as BaseAlertDialogCancel,
} from "./base";
import {
  AlertDialog as RadixAlertDialog,
  AlertDialogTrigger as RadixAlertDialogTrigger,
  AlertDialogContent as RadixAlertDialogContent,
  AlertDialogHeader as RadixAlertDialogHeader,
  AlertDialogTitle as RadixAlertDialogTitle,
  AlertDialogDescription as RadixAlertDialogDescription,
  AlertDialogFooter as RadixAlertDialogFooter,
  AlertDialogAction as RadixAlertDialogAction,
  AlertDialogCancel as RadixAlertDialogCancel,
} from "./radix";

const meta = {
  title: "UI/Alert Dialog",
  component: RadixAlertDialog,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixAlertDialog>;

export default meta;

type Story = StoryObj<typeof RadixAlertDialog>;

export const Playground: Story = {
  render: () => (
    <RadixAlertDialog>
      <RadixAlertDialogTrigger asChild>
        <Button variant="outline">Open Alert Dialog</Button>
      </RadixAlertDialogTrigger>
      <RadixAlertDialogContent>
        <RadixAlertDialogHeader>
          <RadixAlertDialogTitle>Are you absolutely sure?</RadixAlertDialogTitle>
          <RadixAlertDialogDescription>
            This action cannot be undone. This will permanently delete your account and remove your data from our servers.
          </RadixAlertDialogDescription>
        </RadixAlertDialogHeader>
        <RadixAlertDialogFooter>
          <RadixAlertDialogCancel>Cancel</RadixAlertDialogCancel>
          <RadixAlertDialogAction>Continue</RadixAlertDialogAction>
        </RadixAlertDialogFooter>
      </RadixAlertDialogContent>
    </RadixAlertDialog>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseAlertDialog>
      <BaseAlertDialogTrigger render={<Button variant="outline">Open Base Alert</Button>} />
      <BaseAlertDialogContent>
        <BaseAlertDialogHeader>
          <BaseAlertDialogTitle>Are you sure?</BaseAlertDialogTitle>
          <BaseAlertDialogDescription>This action cannot be undone. (Base UI)</BaseAlertDialogDescription>
        </BaseAlertDialogHeader>
        <BaseAlertDialogFooter>
          <BaseAlertDialogCancel>Cancel</BaseAlertDialogCancel>
          <BaseAlertDialogAction>Continue</BaseAlertDialogAction>
        </BaseAlertDialogFooter>
      </BaseAlertDialogContent>
    </BaseAlertDialog>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixAlertDialog>
      <RadixAlertDialogTrigger asChild>
        <Button variant="outline">Open Radix Alert</Button>
      </RadixAlertDialogTrigger>
      <RadixAlertDialogContent>
        <RadixAlertDialogHeader>
          <RadixAlertDialogTitle>Are you sure?</RadixAlertDialogTitle>
          <RadixAlertDialogDescription>This action cannot be undone. (Radix UI)</RadixAlertDialogDescription>
        </RadixAlertDialogHeader>
        <RadixAlertDialogFooter>
          <RadixAlertDialogCancel>Cancel</RadixAlertDialogCancel>
          <RadixAlertDialogAction>Continue</RadixAlertDialogAction>
        </RadixAlertDialogFooter>
      </RadixAlertDialogContent>
    </RadixAlertDialog>
  ),
};
