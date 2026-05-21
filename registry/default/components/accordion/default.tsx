import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/registry/default/ui/accordion/base";

export default function Component() {
  return (
    <Accordion className="w-full lg:w-[75%]">
      <AccordionItem value="toui-1">
        <AccordionTrigger>Base UI</AccordionTrigger>
        <AccordionPanel>Example with Base UI</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="toui-2">
        <AccordionTrigger>Who benefits from ToUI?</AccordionTrigger>
        <AccordionPanel>
          Developers looking to save time with pre-built CRUD solutions.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="toui-3">
        <AccordionTrigger>Why choose ToUI?</AccordionTrigger>
        <AccordionPanel>
          ToUI simplifies development with plug-and-play CRUDs.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
