import { Button } from "@/registry/default/ui/button/radix";
import { ButtonGroup } from "@/registry/default/ui/button-group/radix";

export default function Component() {
  return (
    <div className="flex flex-col gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <ButtonGroup key={size}>
          <Button variant="outline" size={size}>Left</Button>
          <Button variant="outline" size={size}>Center</Button>
          <Button variant="outline" size={size}>Right</Button>
        </ButtonGroup>
      ))}
    </div>
  );
}
