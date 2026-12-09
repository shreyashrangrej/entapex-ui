import { LayersIcon, PaletteIcon } from "lucide-react";
import { ExamplesNav } from "@/components/examples/examples-nav";

export default function ExamplesLayout({ children }: LayoutProps<"/examples">) {
  return (
    <main className="site-width flex flex-1 flex-col gap-8 py-10 lg:py-12">
      <header className="flex flex-col gap-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-2.5">
            <p className="font-mono text-brand text-xs uppercase tracking-[0.14em]">
              Application gallery
            </p>
            <h1 className="font-semibold text-4xl tracking-tight">Examples</h1>
            <p className="max-w-2xl text-muted-foreground">
              Four production-grade workspaces assembled exclusively from EntApex UI primitives.
              Switch themes, style presets, or corner radii from the header to watch every surface
              adapt in real time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 rounded-lg border bg-card px-3 py-1.5 font-mono text-muted-foreground tabular-nums">
              <LayersIcon aria-hidden="true" className="size-3.5 text-brand" />
              <span>4 workspaces · 24 primitives</span>
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-lg border bg-card px-3 py-1.5 font-mono text-muted-foreground">
              <PaletteIcon aria-hidden="true" className="size-3.5 text-brand" />
              <span>Live token sync</span>
            </span>
          </div>
        </div>

        <ExamplesNav />
      </header>
      {children}
    </main>
  );
}
