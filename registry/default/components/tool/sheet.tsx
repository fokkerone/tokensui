import { FileTextIcon } from 'lucide-react'
import {
  Sheet,
  SheetBody,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/registry/default/ui/sheet/base'
import { Trace, TraceIcon, TraceLine, TraceOutput, TraceTitle } from '@/registry/default/ui/trace/base'

const file = `{
  "name": "chat",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build"
  },
  "packageManager": "pnpm@10.18.0"
}`

export default function Component() {
  return (
    <Trace className="w-full max-w-md">
      <Sheet>
        <SheetTrigger>
          <TraceLine>
            <TraceIcon>
              <FileTextIcon />
            </TraceIcon>
            <TraceTitle>Read package.json</TraceTitle>
          </TraceLine>
        </SheetTrigger>
        <SheetContent className="sm:max-w-lg">
          <SheetHeader>
            <SheetTitle>package.json</SheetTitle>
            <SheetDescription>9 lines, read by the agent.</SheetDescription>
          </SheetHeader>
          <SheetBody>
            <TraceOutput lineNumbers className="max-h-none">
              {file}
            </TraceOutput>
          </SheetBody>
        </SheetContent>
      </Sheet>
    </Trace>
  )
}
