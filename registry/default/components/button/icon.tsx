import { Button } from '@/registry/default/ui/button/radix';
import { Mail, Settings, User, X } from 'lucide-react';

export default function ButtonDemo() {
  return (
    <div className="flex items-center gap-4">
      <Button variant="default" size="icon">
        <User />
      </Button>
      <Button variant="outline" size="icon">
        <Mail />
      </Button>
      <Button variant="ghost" size="icon">
        <Settings />
      </Button>
      <Button variant="outline" size="icon">
        <X />
      </Button>
    </div>
  );
}
