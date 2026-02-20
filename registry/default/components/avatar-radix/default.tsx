import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar/radix';

export default function AvatarDemo() {
  return (
    <Avatar>
      <AvatarImage src="/media/avatars/9.jpg" alt="@maxim.chartier" />
      <AvatarFallback>MC</AvatarFallback>
    </Avatar>
  );
}
