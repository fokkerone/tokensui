import { MailIcon } from 'lucide-react'
import { Button } from '@/registry/default/ui/button/base'
import { Float } from '@/registry/default/ui/float/base'

export default function Component() {
  return (
    <div className="relative inline-flex">
      <Button variant="outline" aria-label="Inbox, new messages">
        <MailIcon />
        Inbox
      </Button>
      <Float aria-hidden="true" className="size-3 rounded-full border-2 border-background bg-primary" />
    </div>
  )
}
