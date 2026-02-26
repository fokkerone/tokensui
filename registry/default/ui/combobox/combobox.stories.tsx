import type { Meta, StoryObj } from "@storybook/react";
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
  tags: ["autodocs"],
  parameters: { layout: "centered" },
} satisfies Meta;

export default meta;

const fruits = [
  "Apple",
  "Banana",
  "Cherry",
  "Date",
  "Elderberry",
  "Fig",
  "Grape",
];

export const Base: StoryObj = {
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

export const Radix: StoryObj = {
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
