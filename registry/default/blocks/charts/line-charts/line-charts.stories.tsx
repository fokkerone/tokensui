import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import LineChart1 from "./line-chart-1";
import LineChart2 from "./line-chart-2";
import LineChart3 from "./line-chart-3";
import LineChart4 from "./line-chart-4";
import LineChart5 from "./line-chart-5";
import LineChart6 from "./line-chart-6";
import LineChart7 from "./line-chart-7";
import LineChart8 from "./line-chart-8";
import LineChart9 from "./line-chart-9";

const meta = {
  title: "Blocks/Charts/Line Charts",
} satisfies Meta;

export default meta;

export const Chart1: StoryObj = {
  render: () => <LineChart1 />,
};

export const Chart2: StoryObj = {
  render: () => <LineChart2 />,
};

export const Chart3: StoryObj = {
  render: () => <LineChart3 />,
};

export const Chart4: StoryObj = {
  render: () => <LineChart4 />,
};

export const Chart5: StoryObj = {
  render: () => <LineChart5 />,
};

export const Chart6: StoryObj = {
  render: () => <LineChart6 />,
};

export const Chart7: StoryObj = {
  render: () => <LineChart7 />,
};

export const Chart8: StoryObj = {
  render: () => <LineChart8 />,
};

export const Chart9: StoryObj = {
  render: () => <LineChart9 />,
};
