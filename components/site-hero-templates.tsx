export function SiteHeroTemplates() {
  return (
    <div className="container">
      <div className="flex items-center justify-center py-10 lg:py-2 lg:h-[380px] mb-5">
        <div className="flex items-center flex-col justify-between gap-6">
          <h1 className="text-2xl lg:text-[48px] font-bold text-center">Built with Token UI</h1>

          <div className="text-center text-xl max-w-4xl text-muted-foreground">
            Save time and ship faster with premium and free templates and starter kits built around solid BaseUI &
            Shadcn-UI foundation backed by design tokens. Fully compatible with shadcn/ui (or usable standalone),
            TokenUI is crafted by a small core team following best practices. Ideal for AI vibed/spec driven MVPs and
            production-ready applications that demand modern design, consistency, and smooth performance.
          </div>
        </div>
      </div>
    </div>
  );
}
