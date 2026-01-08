import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar/base';

export default function Component() {
  return (
    <Avatar>
      <AvatarImage src="/media/avatars/14.png" alt="@reui" />
      <AvatarFallback>CH</AvatarFallback>
    </Avatar>
  );
}
