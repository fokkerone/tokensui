import { Button } from "@/registry/default/ui/button/base";
import { ButtonGroup } from "@/registry/default/ui/button-group/base";

export default function Component() {
  return (
    <ButtonGroup orientation="vertical">
      <Button variant="outline">Top</Button>
      <Button variant="outline">Middle</Button>
      <Button variant="outline">Bottom</Button>
    </ButtonGroup>
  );
}
