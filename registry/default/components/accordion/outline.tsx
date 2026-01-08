import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/registry/default/ui/accordion/radix';

export default function AccordionDemo() {
  return (
    <Accordion type="single" variant="outline" collapsible className="w-full lg:w-[75%]">
      <AccordionItem value="Toui-1">
        <AccordionTrigger>What is Toui?</AccordionTrigger>
        <AccordionContent>Toui provides ready-to-use CRUD examples for developers.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="Toui-2">
        <AccordionTrigger>Who benefits from Toui?</AccordionTrigger>
        <AccordionContent>Developers looking to save time with pre-built CRUD solutions.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="Toui-3">
        <AccordionTrigger>Why choose Toui?</AccordionTrigger>
        <AccordionContent>Toui simplifies development with plug-and-play CRUDs.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
