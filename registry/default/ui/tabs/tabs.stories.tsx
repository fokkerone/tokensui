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

type PlaygroundArgs = React.ComponentProps<typeof RadixTabs> & {
  variant?: "default" | "button" | "line";
  size?: "xs" | "sm" | "md" | "lg";
  shape?: "default" | "pill";
};

const meta = {
  title: "UI/Tabs",
  component: RadixTabs,
  tags: ["autodocs"],
  argTypes: {
    defaultValue: { control: "text" },
    variant: {
      control: "select",
      options: ["default", "button", "line"],
    },
    size: {
      control: "select",
      options: ["xs", "sm", "md", "lg"],
    },
    shape: {
      control: "select",
      options: ["default", "pill"],
    },
  },
  args: {
    defaultValue: "tab1",
    variant: "default",
    size: "md",
    shape: "default",
  },
} satisfies Meta<PlaygroundArgs>;

export default meta;

type Story = StoryObj<PlaygroundArgs>;

export const Playground: Story = {
  render: ({ variant, size, shape, ...args }) => (
    <RadixTabs {...args} className="w-full max-w-md">
      <RadixTabsList variant={variant} size={size} shape={shape}>
        <RadixTabsTrigger value="tab1">Account</RadixTabsTrigger>
        <RadixTabsTrigger value="tab2">Password</RadixTabsTrigger>
        <RadixTabsTrigger value="tab3">Settings</RadixTabsTrigger>
      </RadixTabsList>
      <RadixTabsContent value="tab1">
        <p className="text-sm p-4">Account settings</p>
      </RadixTabsContent>
      <RadixTabsContent value="tab2">
        <p className="text-sm p-4">Password settings</p>
      </RadixTabsContent>
      <RadixTabsContent value="tab3">
        <p className="text-sm p-4">General settings</p>
      </RadixTabsContent>
    </RadixTabs>
  ),
};

export const Base: Story = {
  render: ({ variant, size, shape, ...args }) => (
    <BaseTabs {...args} className="w-full max-w-md">
      <BaseTabsList variant={variant} size={size} shape={shape}>
        <BaseTabsTrigger value="tab1">Account</BaseTabsTrigger>
        <BaseTabsTrigger value="tab2">Password</BaseTabsTrigger>
        <BaseTabsTrigger value="tab3">Settings</BaseTabsTrigger>
      </BaseTabsList>
      <BaseTabsContent value="tab1">
        <p className="text-sm p-1">Account settings (Base UI)</p>
      </BaseTabsContent>
      <BaseTabsContent value="tab2">
        <p className="text-sm p-1">Password settings</p>
      </BaseTabsContent>
      <BaseTabsContent value="tab3">
        <p className="text-sm p-1">General settings</p>
      </BaseTabsContent>
    </BaseTabs>
  ),
};

export const Radix: Story = {
  render: ({ variant, size, shape, ...args }) => (
    <RadixTabs {...args} className="w-full max-w-md">
      <RadixTabsList variant={variant} size={size} shape={shape}>
        <RadixTabsTrigger value="tab1">Account</RadixTabsTrigger>
        <RadixTabsTrigger value="tab2">Password</RadixTabsTrigger>
        <RadixTabsTrigger value="tab3">Settings</RadixTabsTrigger>
      </RadixTabsList>
      <RadixTabsContent value="tab1">
        <p className="text-sm p-4">Account settings (Radix UI)</p>
      </RadixTabsContent>
      <RadixTabsContent value="tab2">
        <p className="text-sm p-4">Password settings</p>
      </RadixTabsContent>
      <RadixTabsContent value="tab3">
        <p className="text-sm p-4">General settings</p>
      </RadixTabsContent>
    </RadixTabs>
  ),
};

export const Variants: Story = {
  render: ({ size, shape }) => (
    <div className="flex flex-col gap-8 w-full max-w-md">
      {(["default", "button", "line"] as const).map((variant) => (
        <div key={variant}>
          <p className="text-sm font-medium text-muted-foreground mb-2 capitalize">
            {variant}
          </p>
          <BaseTabs defaultValue="tab1">
            <BaseTabsList variant={variant} size={size} shape={shape}>
              <BaseTabsTrigger value="tab1">Account</BaseTabsTrigger>
              <BaseTabsTrigger value="tab2">Password</BaseTabsTrigger>
              <BaseTabsTrigger value="tab3">Settings</BaseTabsTrigger>
            </BaseTabsList>
            <BaseTabsContent value="tab1">
              <p className="text-sm p-4">Content for {variant}</p>
            </BaseTabsContent>
          </BaseTabs>
        </div>
      ))}
    </div>
  ),
};
