import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Combobox as BaseCombobox,
  ComboboxInput as BaseComboboxInput,
  ComboboxContent as BaseComboboxContent,
  ComboboxEmpty as BaseComboboxEmpty,
  ComboboxList as BaseComboboxList,
  ComboboxItem as BaseComboboxItem,
} from "./base";
import {
  Combobox as RadixCombobox,
  ComboboxInput as RadixComboboxInput,
  ComboboxContent as RadixComboboxContent,
  ComboboxEmpty as RadixComboboxEmpty,
  ComboboxList as RadixComboboxList,
  ComboboxItem as RadixComboboxItem,
} from "./radix";

const meta = {
  title: "UI/Combobox",
  component: RadixCombobox,
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta<typeof RadixCombobox>;

export default meta;

type Story = StoryObj<typeof RadixCombobox>;

const fruits = [
  "Apple",
  "Banana",
  "Cherry",
  "Date",
  "Elderberry",
  "Fig",
  "Grape",
];

export const Playground: Story = {
  render: () => (
    <RadixCombobox>
      <RadixComboboxInput placeholder="Search fruits..." />
      <RadixComboboxContent>
        <RadixComboboxEmpty>No fruit found.</RadixComboboxEmpty>
        <RadixComboboxList>
          {fruits.map((fruit) => (
            <RadixComboboxItem key={fruit} value={fruit}>
              {fruit}
            </RadixComboboxItem>
          ))}
        </RadixComboboxList>
      </RadixComboboxContent>
    </RadixCombobox>
  ),
};

export const Base: Story = {
  render: () => (
    <BaseCombobox>
      <BaseComboboxInput placeholder="Search fruits... (Base)" />
      <BaseComboboxContent>
        <BaseComboboxEmpty>No fruit found.</BaseComboboxEmpty>
        <BaseComboboxList>
          {fruits.map((fruit) => (
            <BaseComboboxItem key={fruit} value={fruit}>
              {fruit}
            </BaseComboboxItem>
          ))}
        </BaseComboboxList>
      </BaseComboboxContent>
    </BaseCombobox>
  ),
};

export const Radix: Story = {
  render: () => (
    <RadixCombobox>
      <RadixComboboxInput placeholder="Search fruits... (Radix)" />
      <RadixComboboxContent>
        <RadixComboboxEmpty>No fruit found.</RadixComboboxEmpty>
        <RadixComboboxList>
          {fruits.map((fruit) => (
            <RadixComboboxItem key={fruit} value={fruit}>
              {fruit}
            </RadixComboboxItem>
          ))}
        </RadixComboboxList>
      </RadixComboboxContent>
    </RadixCombobox>
  ),
};
