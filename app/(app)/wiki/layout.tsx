import { Container } from '@/registry/default/components/container/container'

export default function WikiLayout({ children }: { children: React.ReactNode }) {
  return (
    <main className="py-8">
      <Container>{children}</Container>
    </main>
  )
}
