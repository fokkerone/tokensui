import { Avatar, AvatarBadge, AvatarFallback, AvatarImage, AvatarStatus } from '@/registry/default/ui/avatar/radix';

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap gap-6 ">
      <Avatar>
        <AvatarImage src="/media/avatars/4.jpg" alt="@token-ui radix base-ui shadcn tailwind" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge>
          <AvatarStatus variant="offline" size="md" />
        </AvatarBadge>
      </Avatar>

      <Avatar>
        <AvatarImage src="/media/avatars/7.jpg" alt="@token-ui" shape="rounded" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge className="">
          <AvatarStatus variant="busy" size="md" />
        </AvatarBadge>
      </Avatar>
      <Avatar>
        <AvatarImage src="/media/avatars/5.jpg" alt="@touiu.dev" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge position="bottomLeft">
          <AvatarStatus variant="offline" className="size-2" />
        </AvatarBadge>
      </Avatar>
      <Avatar>
        <AvatarImage src="/media/avatars/2.jpg" alt="@shadcn.radix.base.tailwind" />
        <AvatarFallback shape="rounded">CH</AvatarFallback>
        <AvatarBadge position="topRight">
          <AvatarStatus variant="away" size="md" />
        </AvatarBadge>
      </Avatar>
      <Avatar>
        <AvatarImage src="/media/avatars/14.png" alt="@designtokens ui" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge position="topLeft">
          <AvatarStatus variant="busy" size="lg" />
        </AvatarBadge>
      </Avatar>
    </div>
  );
}
