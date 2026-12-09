import type { Metadata } from "next";
import { ComponentCard } from "@/components/component-card";
import { byCategory, library } from "@/lib/registry";

export const metadata: Metadata = { title: "Components" };

export default function ComponentsPage() {
  return (
    <main className="flex flex-col gap-12">
      <header className="flex flex-col gap-3">
        <h1 className="font-semibold text-4xl tracking-tight">Components</h1>
        <p className="max-w-xl text-muted-foreground">
          {library.length} components, every one live. Try them here, or open one for its source.
        </p>
      </header>
      {byCategory.map(({ category, items }) => (
        <section key={category} aria-labelledby={`cat-${category}`} className="flex flex-col gap-4">
          <h2 id={`cat-${category}`} className="font-semibold text-xl tracking-tight">
            {category}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {items.map((item, index) => (
              <ComponentCard
                key={item.slug}
                item={item}
                className="fade-in slide-in-from-bottom-2 animate-in fill-mode-backwards duration-400 ease-snappy"
                style={{ animationDelay: `${Math.min(index, 6) * 40}ms` }}
              />
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
