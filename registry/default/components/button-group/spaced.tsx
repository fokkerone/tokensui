import { Button } from "@/registry/default/ui/button/radix";
import { ButtonGroup } from "@/registry/default/ui/button-group/radix";

export default function Component() {
  return (
    <ButtonGroup attached={false}>
      <Button variant="outline">Cut</Button>
      <Button variant="outline">Copy</Button>
      <Button variant="outline">Paste</Button>
    </ButtonGroup>
  );
}
