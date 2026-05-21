import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/registry/default/ui/accordion/radix';

export default function AccordionDemo() {
  return (
    <Accordion type="single" collapsible className="w-full lg:w-[75%]">
      <AccordionItem value="toui-1">
        <AccordionTrigger>Radix UI</AccordionTrigger>
        <AccordionContent>ToUI provides ready-to-use CRUD examples for developers.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="toui-2">
        <AccordionTrigger>Who benefits from ToUI?</AccordionTrigger>
        <AccordionContent>Developers looking to save time with pre-built CRUD solutions.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="toui-3">
        <AccordionTrigger>Why choose ToUI?</AccordionTrigger>
        <AccordionContent>ToUI simplifies development with plug-and-play CRUDs.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
