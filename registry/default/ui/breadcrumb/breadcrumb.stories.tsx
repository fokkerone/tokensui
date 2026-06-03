import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Breadcrumb as BaseBreadcrumb,
  BreadcrumbList as BaseBreadcrumbList,
  BreadcrumbItem as BaseBreadcrumbItem,
  BreadcrumbLink as BaseBreadcrumbLink,
  BreadcrumbSeparator as BaseBreadcrumbSeparator,
  BreadcrumbPage as BaseBreadcrumbPage,
} from "./base";
import {
  Breadcrumb as RadixBreadcrumb,
  BreadcrumbList as RadixBreadcrumbList,
  BreadcrumbItem as RadixBreadcrumbItem,
  BreadcrumbLink as RadixBreadcrumbLink,
  BreadcrumbSeparator as RadixBreadcrumbSeparator,
  BreadcrumbPage as RadixBreadcrumbPage,
} from "./radix";

const meta = {
  title: "UI/Breadcrumb",
  component: RadixBreadcrumb,
  tags: ["autodocs"],
} satisfies Meta<typeof RadixBreadcrumb>;

export default meta;

type Story = StoryObj<typeof RadixBreadcrumb>;

export const Playground: Story = {
  render: () => (
    <RadixBreadcrumb>
      <RadixBreadcrumbList>
        <RadixBreadcrumbItem><RadixBreadcrumbLink href="#">Home</RadixBreadcrumbLink></RadixBreadcrumbItem>
        <RadixBreadcrumbSeparator />
        <RadixBreadcrumbItem><RadixBreadcrumbLink href="#">Components</RadixBreadcrumbLink></RadixBreadcrumbItem>
        <RadixBreadcrumbSeparator />
        <RadixBreadcrumbItem><RadixBreadcrumbPage>Breadcrumb</RadixBreadcrumbPage></RadixBreadcrumbItem>
      </RadixBreadcrumbList>
    </RadixBreadcrumb>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseBreadcrumb>
      <BaseBreadcrumbList>
        <BaseBreadcrumbItem><BaseBreadcrumbLink href="#">Home</BaseBreadcrumbLink></BaseBreadcrumbItem>
        <BaseBreadcrumbSeparator />
        <BaseBreadcrumbItem><BaseBreadcrumbLink href="#">Components</BaseBreadcrumbLink></BaseBreadcrumbItem>
        <BaseBreadcrumbSeparator />
        <BaseBreadcrumbItem><BaseBreadcrumbPage>Breadcrumb</BaseBreadcrumbPage></BaseBreadcrumbItem>
      </BaseBreadcrumbList>
    </BaseBreadcrumb>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixBreadcrumb>
      <RadixBreadcrumbList>
        <RadixBreadcrumbItem><RadixBreadcrumbLink href="#">Home</RadixBreadcrumbLink></RadixBreadcrumbItem>
        <RadixBreadcrumbSeparator />
        <RadixBreadcrumbItem><RadixBreadcrumbLink href="#">Components</RadixBreadcrumbLink></RadixBreadcrumbItem>
        <RadixBreadcrumbSeparator />
        <RadixBreadcrumbItem><RadixBreadcrumbPage>Breadcrumb</RadixBreadcrumbPage></RadixBreadcrumbItem>
      </RadixBreadcrumbList>
    </RadixBreadcrumb>
  ),
};
