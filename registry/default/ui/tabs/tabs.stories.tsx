import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Tabs as BaseTabs,
  TabsList as BaseTabsList,
  TabsTrigger as BaseTabsTrigger,
  TabsContent as BaseTabsContent,
} from "./base";
import {
  Tabs as RadixTabs,
  TabsList as RadixTabsList,
  TabsTrigger as RadixTabsTrigger,
  TabsContent as RadixTabsContent,
} from "./radix";

const meta = {
  title: "UI/Tabs",
  component: RadixTabs,
  tags: ["autodocs"],
  argTypes: {
    defaultValue: { control: "text" },
  },
  args: {
    defaultValue: "tab1",
  },
} satisfies Meta<typeof RadixTabs>;

export default meta;

type Story = StoryObj<typeof RadixTabs>;

export const Playground: Story = {
  render: (args) => (
    <RadixTabs {...args} className="w-full max-w-md">
      <RadixTabsList>
        <RadixTabsTrigger value="tab1">Account</RadixTabsTrigger>
        <RadixTabsTrigger value="tab2">Password</RadixTabsTrigger>
        <RadixTabsTrigger value="tab3">Settings</RadixTabsTrigger>
      </RadixTabsList>
      <RadixTabsContent value="tab1"><p className="text-sm p-4">Account settings</p></RadixTabsContent>
      <RadixTabsContent value="tab2"><p className="text-sm p-4">Password settings</p></RadixTabsContent>
      <RadixTabsContent value="tab3"><p className="text-sm p-4">General settings</p></RadixTabsContent>
    </RadixTabs>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseTabs defaultValue="tab1" className="w-full max-w-md">
      <BaseTabsList>
        <BaseTabsTrigger value="tab1">Account</BaseTabsTrigger>
        <BaseTabsTrigger value="tab2">Password</BaseTabsTrigger>
        <BaseTabsTrigger value="tab3">Settings</BaseTabsTrigger>
      </BaseTabsList>
      <BaseTabsContent value="tab1"><p className="text-sm p-4">Account settings (Base UI)</p></BaseTabsContent>
      <BaseTabsContent value="tab2"><p className="text-sm p-4">Password settings</p></BaseTabsContent>
      <BaseTabsContent value="tab3"><p className="text-sm p-4">General settings</p></BaseTabsContent>
    </BaseTabs>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixTabs defaultValue="tab1" className="w-full max-w-md">
      <RadixTabsList>
        <RadixTabsTrigger value="tab1">Account</RadixTabsTrigger>
        <RadixTabsTrigger value="tab2">Password</RadixTabsTrigger>
        <RadixTabsTrigger value="tab3">Settings</RadixTabsTrigger>
      </RadixTabsList>
      <RadixTabsContent value="tab1"><p className="text-sm p-4">Account settings (Radix UI)</p></RadixTabsContent>
      <RadixTabsContent value="tab2"><p className="text-sm p-4">Password settings</p></RadixTabsContent>
      <RadixTabsContent value="tab3"><p className="text-sm p-4">General settings</p></RadixTabsContent>
    </RadixTabs>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-8 w-full max-w-md">
      {(["default", "button", "line"] as const).map((variant) => (
        <div key={variant}>
          <p className="text-sm font-medium text-muted-foreground mb-2 capitalize">{variant}</p>
          <BaseTabs defaultValue="tab1">
            <BaseTabsList variant={variant}>
              <BaseTabsTrigger value="tab1">Account</BaseTabsTrigger>
              <BaseTabsTrigger value="tab2">Password</BaseTabsTrigger>
              <BaseTabsTrigger value="tab3">Settings</BaseTabsTrigger>
            </BaseTabsList>
            <BaseTabsContent value="tab1"><p className="text-sm p-4">Content for {variant}</p></BaseTabsContent>
          </BaseTabs>
        </div>
      ))}
    </div>
  ),
};
