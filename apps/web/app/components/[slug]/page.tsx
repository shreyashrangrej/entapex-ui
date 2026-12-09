import { readFile } from "node:fs/promises";
import path from "node:path";
import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CodeBlock } from "@/components/code-block";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@/components/kit/tabs";
import { findComponent, library } from "@/lib/registry";

export function generateStaticParams() {
  return library.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/components/[slug]">): Promise<Metadata> {
  const item = findComponent((await params).slug);
  return item ? { title: item.name, description: item.description } : {};
}

// Cached so the page prerenders; the slug is checked against the registry first, so no path tricks.
async function source(folder: string, slug: string) {
  "use cache";
  return readFile(path.join(process.cwd(), "components", folder, `${slug}.tsx`), "utf8");
}

export default async function ComponentPage({ params }: PageProps<"/components/[slug]">) {
  const item = findComponent((await params).slug);
  if (!item) notFound(); // only the registry's slugs exist

  const [demoCode, kitCode] = await Promise.all([
    source("demos", item.slug),
    source("kit", item.slug),
  ]);
  const index = library.indexOf(item);
  const prev = library[index - 1];
  const next = library[index + 1];

  return (
    <main className="fade-in slide-in-from-bottom-1 flex animate-in flex-col gap-8 transition-none duration-300 ease-snappy">
      <header className="flex flex-col gap-3">
        <nav aria-label="Breadcrumb" className="font-mono text-muted-foreground text-xs">
          <Link href="/components" className="hover:text-foreground">
            Components
          </Link>{" "}
          / {item.name}
        </nav>
        <h1 className="font-semibold text-4xl tracking-tight">{item.name}</h1>
        <p className="max-w-xl text-muted-foreground">{item.description}</p>
        <code className="w-fit rounded-md bg-muted px-2 py-1 font-mono text-xs">
          @ui-sdk/react/{item.entry}
        </code>
      </header>

      <section
        aria-label="Preview"
        className="flex min-h-72 items-center justify-center rounded-2xl border bg-[radial-gradient(var(--art-line)_1px,transparent_1px)] bg-card bg-size-[16px_16px] p-8"
      >
        <item.Demo />
      </section>

      <div className="flex flex-col gap-2">
        <Tabs defaultValue="usage">
          <TabsList aria-label="Source">
            <TabsTab value="usage">Usage</TabsTab>
            <TabsTab value="component">Component</TabsTab>
          </TabsList>
          <TabsPanel value="usage" className="min-w-0">
            <CodeBlock fileName={`components/demos/${item.slug}.tsx`} code={demoCode} />
          </TabsPanel>
          <TabsPanel value="component" className="min-w-0">
            <CodeBlock fileName={`components/kit/${item.slug}.tsx`} code={kitCode} />
          </TabsPanel>
        </Tabs>
        <p className="text-muted-foreground text-xs">
          Component source imports <code className="font-mono">KitProps</code> from{" "}
          <code className="font-mono">components/kit/types.ts</code> and{" "}
          <code className="font-mono">cn</code> from <code className="font-mono">@/lib/utils</code>.
        </p>
      </div>

      <nav
        aria-label="More components"
        className="flex justify-between gap-4 border-t pt-6 text-sm"
      >
        {prev ? (
          <Link
            href={`/components/${prev.slug}`}
            className="group flex items-center gap-2 hover:text-brand"
          >
            <ArrowLeftIcon
              aria-hidden="true"
              className="size-4 transition-transform duration-200 ease-snappy group-hover:-translate-x-1"
            />
            {prev.name}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/components/${next.slug}`}
            className="group flex items-center gap-2 hover:text-brand"
          >
            {next.name}
            <ArrowRightIcon
              aria-hidden="true"
              className="size-4 transition-transform duration-200 ease-snappy group-hover:translate-x-1"
            />
          </Link>
        )}
      </nav>
    </main>
  );
}
