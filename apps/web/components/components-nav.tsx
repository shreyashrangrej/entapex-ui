"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { library } from "@/lib/registry";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/components", name: "Overview" },
  ...library.map((item) => ({ href: `/components/${item.slug}`, name: item.name })),
];

export function ComponentsNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Components" className="sticky top-24 h-fit w-44 shrink-0 max-lg:hidden">
      <ul className="flex flex-col gap-0.5 text-sm">
        {LINKS.map((link) => {
          const active = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "block rounded-md px-3 py-1.5 text-muted-foreground transition-colors duration-150 hover:bg-accent hover:text-foreground",
                  active && "bg-accent font-medium text-foreground",
                )}
              >
                {link.name}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
