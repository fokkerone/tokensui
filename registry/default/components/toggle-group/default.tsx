import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/registry/default/ui/toggle-group/base";

export default function ToggleGroupDefault() {
  return (
    <ToggleGroup multiple={true} defaultValue={["1W", "1M"]}>
      <ToggleGroupItem value="1D">Day</ToggleGroupItem>
      <ToggleGroupItem value="1W">Week</ToggleGroupItem>
      <ToggleGroupItem value="1M">Month</ToggleGroupItem>
      <ToggleGroupItem value="6M">6 Months</ToggleGroupItem>
      <ToggleGroupItem value="1Y">Year</ToggleGroupItem>
    </ToggleGroup>
  );
}
