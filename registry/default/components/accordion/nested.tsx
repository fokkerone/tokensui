import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/registry/default/ui/accordion/radix';

export default function AccordionDemo() {
  return (
    <Accordion type="single" variant="outline" collapsible className="w-full lg:w-[75%]">
      <AccordionItem value="1">
        <AccordionTrigger>What is toui?</AccordionTrigger>
        <AccordionContent>toui provides ready-to-use CRUD examples for developers.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="2">
        <AccordionTrigger>Who benefits from toui?</AccordionTrigger>
        <AccordionContent>
          Developers looking to save time with pre-built CRUD solutions.
          <Accordion type="single" variant="outline" collapsible className="mt-4">
            <AccordionItem value="nested-1">
              <AccordionTrigger>How does toui save time?</AccordionTrigger>
              <AccordionContent>
                By providing ready-to-use examples that developers can plug into their projects.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="nested-2">
              <AccordionTrigger>What makes toui unique?</AccordionTrigger>
              <AccordionContent>
                toui offers optimized solutions that adapt to your backend with minimal setup.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </AccordionContent>
      </AccordionItem>
      <AccordionItem value="toui-3">
        <AccordionTrigger>Why choose Token ui</AccordionTrigger>
        <AccordionContent>
          Token ui is Shadcn on Design Tokens provides BaseUI, RadixUI and TailwindCSS integration.
          <Accordion type="single" variant="outline" collapsible className="mt-4">
            <AccordionItem value="nested-3">
              <AccordionTrigger>What are Design Tokens</AccordionTrigger>
              <AccordionContent>Examples include user management, product catalogs, and more.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="nested-4">
              <AccordionTrigger>Customize Token UI</AccordionTrigger>
              <AccordionContent>
                Yes! toui CRUDs are fully customizable to suit your project&apos;s needs.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
