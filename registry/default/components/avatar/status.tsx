import { Avatar, AvatarBadge, AvatarFallback, AvatarImage, AvatarStatus } from '@/registry/default/ui/avatar/base';

const USERS = [
  { status: 'online', src: '/media/avatars/a3.png', placement: 'top-end' },
  { status: 'away', src: '/media/avatars/14.png', placement: 'top-end' },
  { status: 'busy', src: '/media/avatars/14.png', placement: 'bottom-end' },
  { status: 'offline', src: '/media/avatars/14.png', placement: 'bottom-end' },
] as const;

export default function AvatarDemo() {
  return (
    <div className="flex flex-wrap gap-6">
      {USERS.map(({ status, src, placement }) => (
        <Avatar key={status}>
          <AvatarImage src={src} alt="@maximus" />
          <AvatarFallback>CH</AvatarFallback>
          <AvatarBadge placement={placement} aria-label={status} className="translate-0">
            <AvatarStatus variant={status} className="size-2.5" />
          </AvatarBadge>
        </Avatar>
      ))}
    </div>
  );
}
