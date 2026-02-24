import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Shell01 from "./shell01";
import Shell02 from "./shell02";
import Shell03 from "./shell03";

const meta = {
  title: "Blocks/Application/Shell",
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
