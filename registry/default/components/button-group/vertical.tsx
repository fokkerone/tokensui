import { Button } from "@/registry/default/ui/button/radix";
import { ButtonGroup } from "@/registry/default/ui/button-group/radix";

export default function Component() {
  return (
    <ButtonGroup orientation="vertical">
      <Button variant="outline">Top</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Bottom</Button>
    </ButtonGroup>
  );
}
