import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/registry/default/ui/select/radix";

export default function SelectDemo() {
  return (
    <Select>
      <SelectTrigger className="w-[200px]">
        <SelectValue placeholder="Radix UI" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="apple">Button</SelectItem>
        <SelectItem value="banana">Select</SelectItem>
        <SelectItem value="cherry">Toggle</SelectItem>
        <SelectItem value="orange">Separator</SelectItem>
        <SelectItem value="grape">CheckboxGroup</SelectItem>
      </SelectContent>
    </Select>
  );
}
