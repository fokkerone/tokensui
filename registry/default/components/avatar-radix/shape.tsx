import { Avatar, AvatarBadge, AvatarFallback, AvatarImage, AvatarStatus } from '@/registry/default/ui/avatar/radix';

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap gap-6">
      <Avatar size="lg">
        <AvatarImage shape="circle" src="/media/avatars/maxim2.png" alt="@maximus" />
        <AvatarFallback>MC</AvatarFallback>
        <AvatarBadge shape="circle">
          <AvatarStatus variant="busy" size="md" />
        </AvatarBadge>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage shape="rounded" src="/media/avatars/maxim2.png" alt="@maximus" />
        <AvatarFallback>MC</AvatarFallback>
        <AvatarBadge className="">
          <AvatarStatus variant="busy" size="md" />
        </AvatarBadge>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage shape="square" src="/media/avatars/maxim2.png" alt="@maximus" />
        <AvatarFallback>MC</AvatarFallback>
        <AvatarBadge>
          <AvatarStatus variant="busy" size="md" />
        </AvatarBadge>
      </Avatar>
    </div>
  );
}
