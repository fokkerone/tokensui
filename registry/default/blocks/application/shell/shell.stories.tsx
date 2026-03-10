import type { Meta, StoryObj } from "@storybook/react";
import Shell01 from "./shell01";
import Shell02 from "./shell02";
import Shell03 from "./shell03";
import Shell04 from "./shell04";
import Shell05 from "./shell05";
import Shell06 from "./shell06";

const meta = {
  title: "Blocks/Application/Shell",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;

export const Shell1: StoryObj = {
  render: () => <Shell01 />,
};

export const Shell2: StoryObj = {
  render: () => <Shell02 />,
};

export const Shell3: StoryObj = {
  render: () => <Shell03 />,
};

export const Shell4: StoryObj = {
  render: () => <Shell04 />,
};
export const Shell5: StoryObj = {
  render: () => <Shell05 />,
};

export const Shell6: StoryObj = {
  render: () => <Shell06 />,
};
