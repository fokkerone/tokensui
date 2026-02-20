import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/registry/default/ui/accordion/radix';

export default function AccordionDemo() {
  return (
    <Accordion type="single" collapsible indicator="plus" className="w-full lg:w-[75%]">
      <AccordionItem value="-1">
        <AccordionTrigger>What is ?</AccordionTrigger>
        <AccordionContent> provides ready-to-use CRUD examples for developers.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="-2">
        <AccordionTrigger>Who benefits from ?</AccordionTrigger>
        <AccordionContent>Developers looking to save time with pre-built CRUD solutions.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="-3">
        <AccordionTrigger>Why choose ?</AccordionTrigger>
        <AccordionContent> simplifies development with plug-and-play CRUDs.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
