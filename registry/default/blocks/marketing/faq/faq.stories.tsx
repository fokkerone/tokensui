import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import FAQ from "./faq01";

const meta = {
  title: "Blocks/Marketing/FAQ",
} satisfies Meta;

export default meta;

export const FAQ01: StoryObj = {
  render: () => <FAQ />,
};
