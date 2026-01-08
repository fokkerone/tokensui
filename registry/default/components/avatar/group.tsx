import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar/radix';
import { Button } from '@/registry/default/ui/button';

export default function AvatarGroupDemo() {
  return (
    <div className="flex -space-x-4">
      <Avatar>
        <AvatarImage
          src="/media/avatars/8.jpg"
          alt="@Token UI, Shadcn, BaseUI, RadixUI, Avatar"
          className="ring-2, ring-background"
        />
        <AvatarFallback>CH</AvatarFallback>
      </Avatar>

      <Avatar>
        <AvatarImage
          src="/media/avatars/3.jpg"
          alt="@Token UI, Shadcn, BaseUI, RadixUI, Avatar"
          className="ring-2, ring-background"
        />
        <AvatarFallback>CH</AvatarFallback>
      </Avatar>

      <Avatar>
        <AvatarImage
          src="/media/avatars/4.jpg"
          alt="@Token UI, Shadcn, BaseUI, RadixUI, Avatar"
          className="ring-2, ring-background"
        />
        <AvatarFallback>CH</AvatarFallback>
      </Avatar>

      <Avatar>
        <AvatarFallback>+7</AvatarFallback>
      </Avatar>
    </div>
  );
}
