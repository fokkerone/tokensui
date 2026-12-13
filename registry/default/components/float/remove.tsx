import { XIcon } from 'lucide-react'
import { Avatar, AvatarFallback, AvatarImage } from '@/registry/default/ui/avatar/base'
import { Button } from '@/registry/default/ui/button/base'
import { Float } from '@/registry/default/ui/float/base'

const PEOPLE = [
  { handle: 'shadcn', src: '/media/avatars/14.png' },
  { handle: 'maxim', src: '/media/avatars/maxim.jpeg' },
  { handle: 'toui', src: '/media/avatars/a3.png' },
]

export default function Component() {
  return (
    <div className="flex gap-4">
      {PEOPLE.map((p) => (
        <div key={p.handle} className="relative inline-flex">
          <Avatar size="lg">
            <AvatarImage src={p.src} alt={`@${p.handle}`} />
            <AvatarFallback>{p.handle.slice(0, 2).toUpperCase()}</AvatarFallback>
          </Avatar>
          <Float asChild>
            <Button aria-label={`Remove @${p.handle}`} size="icon-xs" variant="outline" className="size-6 rounded-full">
              <XIcon />
            </Button>
          </Float>
        </div>
      ))}
    </div>
  )
}
