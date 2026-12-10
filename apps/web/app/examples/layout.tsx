import { ExamplesNav } from "@/components/examples/examples-nav";

export default function ExamplesLayout({ children }: LayoutProps<"/examples">) {
  return (
    <main className="site-width flex flex-1 flex-col gap-6 py-10 lg:py-14">
      <header className="flex flex-col gap-3">
        <h1 className="font-semibold text-4xl tracking-tight">Examples</h1>
        <p className="max-w-xl text-muted-foreground">
          Whole screens built from the library. Change the theme or open Customize in the header,
          and they follow.
        </p>
      </header>
      <ExamplesNav />
      {children}
    </main>
  );
}
