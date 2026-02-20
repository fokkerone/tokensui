import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/registry/default/ui/accordion/radix';

export default function AccordionDemo() {
  return (
    <Accordion type="single" variant="solid" collapsible className="w-full lg:w-[75%]">
      <AccordionItem value="TokenUI-1">
        <AccordionTrigger>What is Base TokenUI?</AccordionTrigger>
        <AccordionContent>TokenUI provides ready-to-use CRUD examples for developers.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="TokenUI-2">
        <AccordionTrigger>Who benefits from TokenUI?</AccordionTrigger>
        <AccordionContent>Developers looking to save time with pre-built CRUD solutions.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="TokenUI-3">
        <AccordionTrigger>Why choose TokenUI?</AccordionTrigger>
        <AccordionContent>TokenUI simplifies development with plug-and-play CRUDs.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
