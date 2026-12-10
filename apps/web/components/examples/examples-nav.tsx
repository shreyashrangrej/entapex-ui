"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/examples/dashboard", label: "Dashboard" },
  { href: "/examples/authentication", label: "Authentication" },
  { href: "/examples/settings", label: "Settings" },
  { href: "/examples/tasks", label: "Tasks" },
];

export function ExamplesNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Examples" className="-mx-1 flex gap-1 overflow-x-auto px-1 text-sm">
      {LINKS.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          aria-current={pathname === link.href ? "page" : undefined}
          className="shrink-0 rounded-full px-3 py-1.5 text-muted-foreground transition-colors duration-150 hover:text-foreground aria-[current=page]:bg-accent aria-[current=page]:text-foreground"
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
