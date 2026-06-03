import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/registry/default/ui/button/radix";
import { ButtonGroup } from "@/registry/default/ui/button-group/radix";

export default function Component() {
  return (
    <ButtonGroup>
      <Button variant="outline" size="icon"><ChevronLeft /></Button>
      <Button variant="outline">Page 1 of 10</Button>
      <Button variant="outline" size="icon"><ChevronRight /></Button>
    </ButtonGroup>
  );
}
