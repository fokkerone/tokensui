import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/registry/default/ui/accordion/base";

export default function Component() {
  return (
    <Accordion className="w-full lg:w-[75%]">
      <AccordionItem value="reui-1">
        <AccordionTrigger>Base UI</AccordionTrigger>
        <AccordionPanel>Example with Base UI</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="reui-2">
        <AccordionTrigger>Who benefits from ReUI?</AccordionTrigger>
        <AccordionPanel>
          Developers looking to save time with pre-built CRUD solutions.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="reui-3">
        <AccordionTrigger>Why choose ReUI?</AccordionTrigger>
        <AccordionPanel>
          ReUI simplifies development with plug-and-play CRUDs.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
