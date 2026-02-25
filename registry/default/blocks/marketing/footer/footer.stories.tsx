import type { Meta, StoryObj } from "@storybook/react";
import Footer01 from "./footer01";
import Footer02 from "./footer02";
import Footer03 from "./footer03";
import Footer04 from "./footer04";

const meta = {
  title: "Blocks/Marketing/Footer",
} satisfies Meta;

export default meta;

export const Footer1: StoryObj = {
  render: () => <Footer01 />,
};

export const Footer2: StoryObj = {
  render: () => <Footer02 />,
};

export const Footer3: StoryObj = {
  render: () => <Footer03 />,
};

export const Footer4: StoryObj = {
  render: () => <Footer04 />,
};
