import { Avatar, AvatarFallback, AvatarImage, AvatarStatus } from '@/registry/default/ui/avatar/base'
import { Float } from '@/registry/default/ui/float/base'

export default function Component() {
  return (
    <div className="flex gap-6">
      {(['online', 'away', 'busy', 'offline'] as const).map((status) => (
        <div key={status} className="relative inline-flex">
          <Avatar>
            <AvatarImage src="/media/avatars/14.png" alt="@toui" />
            <AvatarFallback>CH</AvatarFallback>
          </Avatar>
          <Float placement="bottom-end" className="translate-0" aria-label={status}>
            <AvatarStatus variant={status} className="size-2.5 ring-2" />
          </Float>
        </div>
      ))}
    </div>
  )
}
