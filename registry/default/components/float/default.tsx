import { BellIcon } from 'lucide-react'
import { Badge } from '@/registry/default/ui/badge/base'
import { Button } from '@/registry/default/ui/button/base'
import { Float } from '@/registry/default/ui/float/base'

export default function Component() {
  return (
    <div className="relative inline-flex">
      <Button aria-label="Notifications, 9+ unread" size="icon-lg" variant="outline">
        <BellIcon />
      </Button>
      <Float aria-hidden="true">
        <Badge shape="circle" size="sm" variant="primary">
          9+
        </Badge>
      </Float>
    </div>
  )
}
