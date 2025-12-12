import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from '@/registry/default/ui/base-accordion';

export default function Component() {
  return (
    <Accordion openMultiple={false} className="w-full lg:w-[75%]">
      <AccordionItem value="reui-1">
        <AccordionHeader>
          <AccordionTrigger>What is Token UI</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Token UI provides you Base UI and Radix UI components for building user interfaces with ready made Shadcn Like
          Tailwind styles and variants and on top we have CSS Design Tokens on Component level
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="reui-2">
        <AccordionHeader>
          <AccordionTrigger>Who benefits from Token UI?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          Developers looking to save time with pre-built CRUD solutions on top of the most popular headless Component
          from Radix UI and Base UI.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="reui-3">
        <AccordionHeader>
          <AccordionTrigger>Why choose Token UI?</AccordionTrigger>
        </AccordionHeader>
        <AccordionPanel>
          We povide you everthing you need in your AI Vibe or Spec driven Frontend Coding session to build modern user
          interfaces efficiently.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}
