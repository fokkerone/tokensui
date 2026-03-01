import type { Meta, StoryObj } from "@storybook/react";
import { ComponentData } from "./component-data";

const meta = {
  title: "Website/Blocks/ComponentData",
  //   tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

const blockDoc = {
  title: "Hero Block. asdköasdöalkdas maslkdjaskdj oasjd",
  access: "Pro",
  created: "2025-12-01",
  updated: "2026-02-01",
  type: "block",
};

export const Default: StoryObj = {
  render: () => <ComponentData {...blockDoc} className="w-120 item" />,
};
