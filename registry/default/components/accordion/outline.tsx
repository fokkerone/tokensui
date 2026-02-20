import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/accordion/base';

export default function Component() {
  return (
    <Accordion multiple={false} className="w-full lg:w-[75%]" variant="outline">
      <AccordionItem value="Token-UI-1">
        <AccordionHeader>
          <AccordionTrigger>What is Token-UI with BaseUI?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Token-UI provides ready-to-use CRUD examples for developers.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="Token-UI-2">
        <AccordionHeader>
          <AccordionTrigger>Who benefits from Token-UI?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Developers looking to save time with pre-built CRUD solutions.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="Token-UI-3">
        <AccordionHeader>
          <AccordionTrigger>Why choose Token-UI?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Token-UI simplifies development with plug-and-play CRUDs.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
