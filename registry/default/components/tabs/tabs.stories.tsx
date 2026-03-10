import type { Meta, StoryObj } from "@storybook/react";
import ExpandableTabsDemo from "./animated-expand";
import AnimatedUnderlineTabsDemo from "./animated-underline";
import IconTextTabsDemo from "./icon-text";
const meta = {
  title: "UI/Tabs",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;

export const AnimatedExpandableTabs: StoryObj = {
  render: () => <ExpandableTabsDemo />,
};

export const AnimatedUnderlineTabs: StoryObj = {
  render: () => <AnimatedUnderlineTabsDemo />,
};

export const IconTextTabs: StoryObj = {
  render: () => <IconTextTabsDemo />,
};
