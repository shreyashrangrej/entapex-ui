"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { byCategory } from "@/lib/registry";
import { cn } from "@/lib/utils";

function NavLink({ href, children }: { href: string; children: string }) {
  const active = usePathname() === href;
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "block rounded-md px-3 py-1 text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground",
        active && "bg-accent font-medium text-foreground",
      )}
    >
      {children}
    </Link>
  );
}

export function ComponentsNav() {
  return (
    <nav
      aria-label="Components"
      className="sticky top-24 max-h-[calc(100dvh-7rem)] w-48 shrink-0 overflow-y-auto pb-8 text-sm max-lg:hidden"
    >
      <NavLink href="/components">Overview</NavLink>
      {byCategory.map(({ category, items }) => (
        <div key={category} className="mt-5 flex flex-col gap-0.5">
          <h2 className="px-3 pb-1 font-medium font-sans text-faint text-xs">{category}</h2>
          {items.map((item) => (
            <NavLink key={item.slug} href={`/components/${item.slug}`}>
              {item.name}
            </NavLink>
          ))}
        </div>
      ))}
    </nav>
  );
}
