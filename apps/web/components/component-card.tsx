import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import type { ComponentProps } from "react";
import type { LibraryComponent } from "@/lib/registry";
import { cn } from "@/lib/utils";

/** A live demo on a dotted stage, with a link to the component's page. */
export function ComponentCard({
  item,
  className,
  ...props
}: ComponentProps<"article"> & { item: LibraryComponent }) {
  return (
    <article
      {...props}
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl border bg-card shadow-xs transition-[box-shadow,border-color] duration-200 ease-snappy hover:border-brand/40 hover:shadow-lg",
        className,
      )}
    >
      <div className="flex min-h-48 flex-1 items-center justify-center bg-[radial-gradient(var(--art-line)_1px,transparent_1px)] bg-size-[16px_16px] p-6">
        <item.Demo />
      </div>
      <Link
        href={`/components/${item.slug}`}
        className="group flex items-start justify-between gap-4 border-t p-4 transition-colors hover:bg-accent"
      >
        <span className="flex flex-col gap-1">
          <span className="font-medium">{item.name}</span>
          <span className="text-muted-foreground text-sm">{item.description}</span>
        </span>
        <ArrowUpRightIcon
          aria-hidden="true"
          className="size-4 shrink-0 text-muted-foreground transition-[translate,color] duration-200 ease-snappy group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
        />
      </Link>
    </article>
  );
}
