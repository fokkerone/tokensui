import { Textarea } from "@/registry/default/ui/textarea/radix";

export default function TextareaDemo() {
  return (
    <div className="w-96">
      <Textarea placeholder="Type your message here." readOnly={true} />
    </div>
  );
}
