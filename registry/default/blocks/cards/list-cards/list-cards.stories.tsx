import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import ListCard1 from "./list-card-1";

const meta = {
  title: "Blocks/Cards/List Cards",
} satisfies Meta;

export default meta;

export const Card1: StoryObj = {
  render: () => <ListCard1 />,
};
