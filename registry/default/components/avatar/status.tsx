import { Avatar, AvatarBadge, AvatarFallback, AvatarImage, AvatarStatus } from '@/registry/default/ui/avatar/base';

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap gap-6">
      <Avatar>
        <AvatarImage src="/media/avatars/a3.png" alt="@maximus" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge className="-inset-e-2.5 -top-1.5 absolute">
      
          {/* <AvatarStatus variant="online" className="size-2.5" /> */}
        </AvatarBadge>
      </Avatar>
      <Avatar>
        <AvatarImage src="/media/avatars/14.png" alt="@maximus" />
        <AvatarFallback>XL</AvatarFallback>
        <AvatarBadge className="-inset-e-12.5 -top-1.5">
          <AvatarStatus variant="offline" className="size-2.5" />
        </AvatarBadge>
      </Avatar>
      <Avatar>
        <AvatarImage src="/media/avatars/14.png" alt="@maximus" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge className="-end-1.5 -bottom-1.5">
          <AvatarStatus variant="busy" className="size-2.5" />
        </AvatarBadge>
      </Avatar>
      <Avatar>
        <AvatarImage src="/media/avatars/14.png" alt="@maximus" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge className="-end-1.5 -bottom-1.5">
          <AvatarStatus variant="offline" className="size-2.5" />
        </AvatarBadge>
      </Avatar>
    </div>
  );
}
