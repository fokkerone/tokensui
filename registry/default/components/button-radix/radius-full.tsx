import { Button } from '@/registry/default/ui/button/radix';
import { CalendarCheck } from 'lucide-react';

export default function ButtonDemo() {
  return (
    <div className="flex items-center gap-4">
      <Button variant="outline">Circle button</Button>
      <Button variant="outline" size="icon">
        <CalendarCheck />
      </Button>
    </div>
  );
}
