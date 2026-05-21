import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar/base';
import { Button } from '@/registry/default/ui/button/radix';

export default function AvatarDemo() {
  return (
    <div className="flex -space-x-2">
      <Avatar>
        <AvatarImage src="/media/avatars/2.png" alt="@toui" className="border-2 border-background hover:z-10" />
        <AvatarFallback>CH</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/media/avatars/4.png" alt="@toui" className="border-2 border-background hover:z-10" />
        <AvatarFallback>CH</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/media/avatars/16.png" alt="@toui" className="border-2 border-background hover:z-10" />
        <AvatarFallback>CH</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarImage src="/media/avatars/8.png" alt="@toui" className="border-2 border-background hover:z-10" />
        <AvatarFallback>CH</AvatarFallback>
      </Avatar>
      <Button variant="secondary" size="icon" className="relative size-10 border-2 border-background hover:z-10">
        +7
      </Button>
    </div>
  );
}
