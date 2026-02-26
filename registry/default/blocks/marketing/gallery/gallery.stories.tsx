import type { Meta, StoryObj } from "@storybook/react";
import Gallery from "./gallery01";

const meta = {
  title: "Blocks/Marketing/Gallery",
} satisfies Meta;

export default meta;

export const Gallery01: StoryObj = {
  render: () => <Gallery />,
};
