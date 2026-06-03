import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ChevronLeft, ChevronRight, AlignLeft, AlignCenter, AlignRight } from "lucide-react";
import { Button } from "@/registry/default/ui/button/radix";
import { ButtonGroup } from "./radix";

const meta = {
  title: "UI/Button Group",
  component: ButtonGroup,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
  argTypes: {
    orientation: { control: "radio", options: ["horizontal", "vertical"] },
    attached: { control: "boolean" },
  },
  args: {
    orientation: "horizontal",
    attached: true,
  },
} satisfies Meta<typeof ButtonGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  render: (args) => (
    <ButtonGroup {...args}>
      <Button variant="outline">Cut</Button>
      <Button variant="outline">Copy</Button>
      <Button variant="outline">Paste</Button>
    </ButtonGroup>
  ),
};

export const Default: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline">Cut</Button>
      <Button variant="outline">Copy</Button>
      <Button variant="outline">Paste</Button>
    </ButtonGroup>
  ),
};

export const Spaced: Story = {
  render: () => (
    <ButtonGroup attached={false}>
      <Button variant="outline">Cut</Button>
      <Button variant="outline">Copy</Button>
      <Button variant="outline">Paste</Button>
    </ButtonGroup>
  ),
};

export const Vertical: Story = {
  render: () => (
    <ButtonGroup orientation="vertical">
      <Button variant="outline">Top</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Bottom</Button>
    </ButtonGroup>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline" size="icon"><ChevronLeft /></Button>
      <Button variant="outline">Page 1 of 10</Button>
      <Button variant="outline" size="icon"><ChevronRight /></Button>
    </ButtonGroup>
  ),
};

export const Alignment: Story = {
  render: () => (
    <ButtonGroup>
      <Button variant="outline" size="icon" aria-label="Align left"><AlignLeft /></Button>
      <Button variant="outline" size="icon" aria-label="Align center"><AlignCenter /></Button>
      <Button variant="outline" size="icon" aria-label="Align right"><AlignRight /></Button>
    </ButtonGroup>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <ButtonGroup key={size}>
          <Button variant="outline" size={size}>Left</Button>
          <Button variant="outline" size={size}>Center</Button>
          <Button variant="outline" size={size}>Right</Button>
        </ButtonGroup>
      ))}
    </div>
  ),
};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col items-start gap-4">
      {(["default", "outline", "secondary", "ghost"] as const).map((variant) => (
        <ButtonGroup key={variant}>
          <Button variant={variant}>Left</Button>
          <Button variant={variant}>Center</Button>
          <Button variant={variant}>Right</Button>
        </ButtonGroup>
      ))}
    </div>
  ),
};
