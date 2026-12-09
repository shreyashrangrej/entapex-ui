"use client";

import { ArrowUpRightIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Customizer } from "@/components/customizer";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/components", label: "Components" },
];

const navLink =
  "rounded-full px-3 py-1.5 text-muted-foreground transition-colors duration-200 hover:text-foreground";

/** A floating bar that stays put while the page scrolls under it. */
export function SiteHeader() {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:pt-4">
      <div className="mx-auto flex h-12 max-w-5xl items-center gap-1 rounded-full border bg-background/70 pr-1.5 pl-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_32px_-16px_rgb(0_0_0/0.18)] backdrop-blur-xl backdrop-saturate-150">
        <Link
          href="/"
          className="mr-auto flex items-center gap-2 rounded-full font-heading font-semibold tracking-tight"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 text-brand">
            <path
              d="M4 18 12 6l8 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          EntApex UI
        </Link>
        <nav aria-label="Main" className="flex items-center gap-0.5 text-sm">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cn(
                navLink,
                isActive(item.href) && "bg-accent text-foreground",
                item.href === "/" && "max-sm:hidden",
              )}
            >
              {item.label}
            </Link>
          ))}
          <a
            href="https://ui-sdk.dev/docs/react"
            className={cn(navLink, "flex items-center gap-1 max-sm:hidden")}
          >
            ui-sdk
            <ArrowUpRightIcon aria-hidden="true" className="size-3.5" />
          </a>
        </nav>
        <span aria-hidden="true" className="mx-1 h-5 w-px bg-border" />
        <Customizer />
        <ThemeToggle />
      </div>
    </header>
  );
}
