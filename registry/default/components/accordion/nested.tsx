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
          <AccordionTrigger>What is Token-UI?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>Token-UI provides ready-to-use CRUD examples for developers.</AccordionPanel>
      </AccordionItem>
      <AccordionItem value="Token-UI-2">
        <AccordionHeader>
          <AccordionTrigger>Who benefits from Token-UI?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Developers looking to save time with pre-built CRUD solutions.
          <Accordion multiple={false} className="mt-4" variant="outline">
            <AccordionItem value="nested-1">
              <AccordionHeader>
                <AccordionTrigger>How does Token-UI save time?</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>
                By providing ready-to-use examples that developers can plug into their projects.
              </AccordionPanel>
            </AccordionItem>
            <AccordionItem value="nested-2">
              <AccordionHeader>
                <AccordionTrigger>What makes Token-UI unique?</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>
                Token-UI offers optimized solutions that adapt to your backend with minimal setup.
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="Token-UI-3">
        <AccordionHeader>
          <AccordionTrigger>Why choose Token-UI?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Token-UI simplifies development with plug-and-play CRUDs.
          <Accordion multiple={false} className="mt-4">
            <AccordionItem value="nested-3">
              <AccordionHeader>
                <AccordionTrigger>What types of CRUDs are included?</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>Examples include user management, product catalogs, and more.</AccordionPanel>
            </AccordionItem>
            <AccordionItem value="nested-4">
              <AccordionHeader>
                <AccordionTrigger>Can I customize Token-UI CRUDs?</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>
                Yes! Token-UI CRUDs are fully customizable to suit your project&apos;s needs.
              </AccordionPanel>
            </AccordionItem>
          </Accordion>
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
