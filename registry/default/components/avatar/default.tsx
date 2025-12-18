import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar/radix';

export default function AvatarDemo() {
  return (
    <Avatar>
      <AvatarImage src="/media/avatars/14.png" alt="@reui" />
      <AvatarFallback>CH</AvatarFallback>
    </Avatar>
  );
}
