import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  ResizablePanelGroup as BaseResizablePanelGroup,
  ResizablePanel as BaseResizablePanel,
  ResizableHandle as BaseResizableHandle,
} from "./base";
import {
  ResizablePanelGroup as RadixResizablePanelGroup,
  ResizablePanel as RadixResizablePanel,
  ResizableHandle as RadixResizableHandle,
} from "./radix";

const meta = {
  title: "UI/Resizable",
  component: RadixResizablePanelGroup,
  tags: ["autodocs"],
  argTypes: {
    orientation: {
      control: "select",
      options: ["horizontal", "vertical"],
    },
  },
  args: {
    orientation: "horizontal",
  },
} satisfies Meta<typeof RadixResizablePanelGroup>;

export default meta;

type Story = StoryObj<typeof RadixResizablePanelGroup>;

export const Playground: Story = {
  render: (args) => (
    <RadixResizablePanelGroup {...args} className="max-w-md rounded-lg border">
      <RadixResizablePanel defaultSize={50}>
        <div className="flex h-[200px] items-center justify-center p-6 text-sm">
          Panel 1
        </div>
      </RadixResizablePanel>
      <RadixResizableHandle aria-orientation={args.orientation ?? "horizontal"} />
      <RadixResizablePanel defaultSize={50}>
        <div className="flex h-[200px] items-center justify-center p-6 text-sm">
          Panel 2
        </div>
      </RadixResizablePanel>
    </RadixResizablePanelGroup>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseResizablePanelGroup
      orientation="horizontal"
      className="max-w-md rounded-lg border"
    >
      <BaseResizablePanel defaultSize={50}>
        <div className="flex h-50 items-center justify-center p-6 text-sm">
          Base Panel 1
        </div>
      </BaseResizablePanel>
      <BaseResizableHandle aria-orientation="horizontal" />
      <BaseResizablePanel defaultSize={50}>
        <div className="flex h-50 items-center justify-center p-6 text-sm">
          Base Panel 2
        </div>
      </BaseResizablePanel>
    </BaseResizablePanelGroup>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixResizablePanelGroup
      orientation="horizontal"
      className="max-w-md rounded-lg border"
    >
      <RadixResizablePanel defaultSize={50}>
        <div className="flex h-[200px] items-center justify-center p-6 text-sm">
          Radix Panel 1
        </div>
      </RadixResizablePanel>
      <RadixResizableHandle aria-orientation="horizontal" />
      <RadixResizablePanel defaultSize={50}>
        <div className="flex h-[200px] items-center justify-center p-6 text-sm">
          Radix Panel 2
        </div>
      </RadixResizablePanel>
    </RadixResizablePanelGroup>
  ),
};
