import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
  AvatarStatus,
} from "@/registry/default/ui/avatar/base";

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap items-center gap-6">
      <Avatar className="size-6">
        <AvatarImage src="/media/avatars/2.png" alt="@avatar" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge placement="top-end" className="translate-0">
          <AvatarStatus variant="online" className="size-2" />
        </AvatarBadge>
      </Avatar>
      <Avatar size="lg">
        <AvatarImage src="/media/avatars/2.png" alt="@avatar" />
        <AvatarFallback size="lg">LG</AvatarFallback>
        <AvatarBadge placement="top-end" className="translate-0">
          <AvatarStatus variant="online" className="size-2.5" />
        </AvatarBadge>
      </Avatar>
      <Avatar className="size-10">
        <AvatarImage src="/media/avatars/2.png" alt="@avatar" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge placement="top-end" className="translate-0">
          <AvatarStatus variant="online" className="size-2.5" />
        </AvatarBadge>
      </Avatar>
      <Avatar className="size-14">
        <AvatarImage src="/media/avatars/2.png" alt="@avatar" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge placement="top-end" className="translate-0">
          <AvatarStatus variant="online" className="size-3" />
        </AvatarBadge>
      </Avatar>
      <Avatar className="size-20">
        <AvatarImage src="/media/avatars/2.png" alt="@avatar" />
        <AvatarFallback>CH</AvatarFallback>
        <AvatarBadge placement="top-end" className="translate-0">
          <AvatarStatus variant="online" className="size-3" />
        </AvatarBadge>
      </Avatar>
    </div>
  );
}
