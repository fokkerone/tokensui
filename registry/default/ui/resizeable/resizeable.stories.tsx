import type { Meta, StoryObj } from "@storybook/react";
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
  tags: ["autodocs"],
} satisfies Meta;

export default meta;

export const Base: StoryObj = {
  render: () => (
    <BaseResizablePanelGroup
      direction="horizontal"
      className="max-w-md rounded-lg border"
    >
      <BaseResizablePanel defaultSize={50}>
        <div className="flex h-[200px] items-center justify-center p-6 text-sm">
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

export const Radix: StoryObj = {
  render: () => (
    <RadixResizablePanelGroup
      direction="horizontal"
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
