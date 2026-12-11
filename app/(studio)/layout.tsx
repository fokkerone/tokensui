import { StudioNav } from './studio-nav'

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 flex flex-col bg-background text-foreground">
      <StudioNav />
      <main className="relative min-h-0 flex-1 overflow-hidden">{children}</main>
    </div>
  )
}
