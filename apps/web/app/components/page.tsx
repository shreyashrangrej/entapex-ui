import type { Metadata } from "next";
import { ComponentCard } from "@/components/component-card";
import { library } from "@/lib/registry";

export const metadata: Metadata = { title: "Components" };

export default function ComponentsPage() {
  return (
    <main className="flex flex-col gap-8">
      <header className="flex flex-col gap-3">
        <h1 className="font-semibold text-4xl tracking-tight">Components</h1>
        <p className="max-w-xl text-muted-foreground">
          Every component is live. Try one here, or open it for its source.
        </p>
      </header>
      <div className="grid gap-4 sm:grid-cols-2">
        {library.map((item, index) => (
          <ComponentCard
            key={item.slug}
            item={item}
            className="fade-in slide-in-from-bottom-2 animate-in fill-mode-backwards duration-400 ease-snappy"
            style={{ animationDelay: `${index * 40}ms` }}
          />
        ))}
      </div>
    </main>
  );
}
