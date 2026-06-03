import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Calculator, Calendar, CreditCard, Settings, User } from "lucide-react";
import {
  Command as BaseCommand,
  CommandInput as BaseCommandInput,
  CommandList as BaseCommandList,
  CommandEmpty as BaseCommandEmpty,
  CommandGroup as BaseCommandGroup,
  CommandItem as BaseCommandItem,
  CommandSeparator as BaseCommandSeparator,
} from "./base";
import {
  Command as RadixCommand,
  CommandInput as RadixCommandInput,
  CommandList as RadixCommandList,
  CommandEmpty as RadixCommandEmpty,
  CommandGroup as RadixCommandGroup,
  CommandItem as RadixCommandItem,
  CommandSeparator as RadixCommandSeparator,
} from "./radix";

const meta = {
  title: "UI/Command",
  component: RadixCommand,
  tags: ["autodocs"],
} satisfies Meta<typeof RadixCommand>;

export default meta;

type Story = StoryObj<typeof RadixCommand>;

export const Playground: Story = {
  render: () => (
    <RadixCommand className="rounded-lg border shadow-md w-full max-w-md">
      <RadixCommandInput placeholder="Type a command or search..." />
      <RadixCommandList>
        <RadixCommandEmpty>No results found.</RadixCommandEmpty>
        <RadixCommandGroup heading="Suggestions">
          <RadixCommandItem><Calendar className="mr-2 size-4" /> Calendar</RadixCommandItem>
          <RadixCommandItem><User className="mr-2 size-4" /> Profile</RadixCommandItem>
          <RadixCommandItem><CreditCard className="mr-2 size-4" /> Billing</RadixCommandItem>
        </RadixCommandGroup>
        <RadixCommandSeparator />
        <RadixCommandGroup heading="Settings">
          <RadixCommandItem><Settings className="mr-2 size-4" /> Settings</RadixCommandItem>
          <RadixCommandItem><Calculator className="mr-2 size-4" /> Calculator</RadixCommandItem>
        </RadixCommandGroup>
      </RadixCommandList>
    </RadixCommand>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseCommand className="rounded-lg border shadow-md w-full max-w-md">
      <BaseCommandInput placeholder="Type a command... (Base)" />
      <BaseCommandList>
        <BaseCommandEmpty>No results found.</BaseCommandEmpty>
        <BaseCommandGroup heading="Suggestions">
          <BaseCommandItem><Calendar className="mr-2 size-4" /> Calendar</BaseCommandItem>
          <BaseCommandItem><User className="mr-2 size-4" /> Profile</BaseCommandItem>
          <BaseCommandItem><CreditCard className="mr-2 size-4" /> Billing</BaseCommandItem>
        </BaseCommandGroup>
        <BaseCommandSeparator />
        <BaseCommandGroup heading="Settings">
          <BaseCommandItem><Settings className="mr-2 size-4" /> Settings</BaseCommandItem>
          <BaseCommandItem><Calculator className="mr-2 size-4" /> Calculator</BaseCommandItem>
        </BaseCommandGroup>
      </BaseCommandList>
    </BaseCommand>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixCommand className="rounded-lg border shadow-md w-full max-w-md">
      <RadixCommandInput placeholder="Type a command... (Radix)" />
      <RadixCommandList>
        <RadixCommandEmpty>No results found.</RadixCommandEmpty>
        <RadixCommandGroup heading="Suggestions">
          <RadixCommandItem><Calendar className="mr-2 size-4" /> Calendar</RadixCommandItem>
          <RadixCommandItem><User className="mr-2 size-4" /> Profile</RadixCommandItem>
          <RadixCommandItem><CreditCard className="mr-2 size-4" /> Billing</RadixCommandItem>
        </RadixCommandGroup>
        <RadixCommandSeparator />
        <RadixCommandGroup heading="Settings">
          <RadixCommandItem><Settings className="mr-2 size-4" /> Settings</RadixCommandItem>
          <RadixCommandItem><Calculator className="mr-2 size-4" /> Calculator</RadixCommandItem>
        </RadixCommandGroup>
      </RadixCommandList>
    </RadixCommand>
  ),
};
