import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Gallery from "./gallery01";

const meta = {
  title: "Blocks/Marketing/Gallery",
} satisfies Meta;

export default meta;

export const Gallery01: StoryObj = {
  render: () => <Gallery />,
};
