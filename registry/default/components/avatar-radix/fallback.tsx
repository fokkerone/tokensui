import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar/radix';
import { User } from 'lucide-react';

export default function AvatarDemo() {
  return (
    <div className="flex gap-6">
      <Avatar className="">
        <AvatarImage src="/media/avatars/maxim222.png" alt="@maximus" />
        <AvatarFallback delayMs={1000}>VC</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback className="text-destructive bg-destructive/10">AJ</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback className="text-primary bg-primary/10">
          <User className="size-4" />
        </AvatarFallback>
      </Avatar>
    </div>
  );
}
