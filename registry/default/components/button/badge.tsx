import { Badge } from '@/registry/default/ui/badge/base';
import { Button } from '@/registry/default/ui/button/base';
import { Float } from '@/registry/default/ui/float/base';
import { Bell, CircleCheckBig, MailCheck } from 'lucide-react';

export default function Component() {
  return (
    <div className="flex flex-col items-center gap-10">
      <Button variant="outline" className="relative">
        <Bell />
        <Float aria-hidden="true" className="border-2 border-background rounded-full size-3 bg-primary animate-bounce" />
      </Button>

      <Button variant="outline" size="icon" className="relative">
        <MailCheck />
        <Float>
          <Badge variant="primary" shape="circle" size="sm">
            5
          </Badge>
        </Float>
      </Button>

      <Button variant="outline" className="relative">
        <MailCheck />
        Messages
        <Float>
          <Badge variant="destructive" shape="circle" size="sm">
            5
          </Badge>
        </Float>
      </Button>

      <Button variant="outline">
        <CircleCheckBig />
        Notifications
        <Badge variant="primary" shape="circle" size="sm">
          10+
        </Badge>
      </Button>
    </div>
  );
}
