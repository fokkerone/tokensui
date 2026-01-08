import { Button } from '@/registry/default/ui/button/radix';

export default function ButtonDemo() {
  return (
    <div className="flex items-center gap-2.5">
      <Button variant="ghost">Default</Button>
      <Button variant="default">Primary</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  );
}
