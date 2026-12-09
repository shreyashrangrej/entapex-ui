"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ScrollArea } from "@/components/kit/scroll-area";
import { byCategory, library } from "@/lib/registry";

const link =
  "-ml-px flex w-full items-center border-l border-transparent py-1 pl-4 text-muted-foreground transition-colors duration-150 hover:border-faint hover:text-foreground aria-[current=page]:border-brand aria-[current=page]:font-medium aria-[current=page]:text-foreground";

export function ComponentsNav() {
  const pathname = usePathname();
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <nav
      aria-label="Components"
      className="sticky top-24 h-[calc(100dvh-6rem)] w-56 shrink-0 text-sm max-lg:hidden"
    >
      <ScrollArea className="h-full">
        <div className="pr-3 pb-12">
          <Link
            href="/components"
            aria-current={current("/components")}
            className="flex items-center justify-between rounded-lg px-3 py-1.5 font-medium text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
          >
            Overview
            <span className="text-faint text-xs tabular-nums">{library.length}</span>
          </Link>
          {byCategory.map(({ category, items }) => (
            <section key={category} aria-labelledby={`nav-${category}`} className="mt-6">
              <h2
                id={`nav-${category}`}
                className="mb-2 px-3 font-medium font-sans text-foreground text-xs"
              >
                {category}
              </h2>
              <ul className="ml-3 flex flex-col border-l">
                {items.map((item) => {
                  const href = `/components/${item.slug}`;
                  return (
                    <li key={item.slug} className="flex">
                      <Link href={href} aria-current={current(href)} className={link}>
                        {item.name}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      </ScrollArea>
    </nav>
  );
}
