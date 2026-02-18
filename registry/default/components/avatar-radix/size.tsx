import { Avatar, AvatarBadge, AvatarFallback, AvatarImage, AvatarStatus } from '@/registry/default/ui/avatar/radix';

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Avatar size="xs">
        <AvatarImage src="/media/avatars/2.png" alt="@maximchartier" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge>
          <AvatarStatus variant="busy" className="size-2" />
        </AvatarBadge>
      </Avatar>
      <Avatar size="sm">
        <AvatarImage src="/media/avatars/2.png" alt="@maximchartier" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge>
          <AvatarStatus variant="online" className="size-2.5" />
        </AvatarBadge>
      </Avatar>
      <Avatar size="md">
        <AvatarImage src="/media/avatars/2.png" alt="@maximchartier" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge className="-end-2 -top-2">
          <AvatarStatus variant="online" className="size-2.5" />
        </AvatarBadge>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="/media/avatars/maxim.jpeg" alt="@maximchartier" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge>
          <AvatarStatus variant="online" className="size-2" />
        </AvatarBadge>
      </Avatar>
      <Avatar size="xl">
        <AvatarImage src="/media/avatars/2.png" alt="@maximchartier" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge>
          <AvatarStatus variant="online" className="size-3" />
        </AvatarBadge>
      </Avatar>
    </div>
  );
}
