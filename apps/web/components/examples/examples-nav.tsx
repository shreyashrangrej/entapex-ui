"use client";

import {
  CheckSquareIcon,
  LayoutDashboardIcon,
  LayoutGridIcon,
  LockKeyholeIcon,
  SlidersHorizontalIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const LINKS = [
  { href: "/examples", label: "Overview", icon: LayoutGridIcon, badge: "4" },
  { href: "/examples/dashboard", label: "Dashboard", icon: LayoutDashboardIcon, badge: null },
  { href: "/examples/authentication", label: "Authentication", icon: LockKeyholeIcon, badge: null },
  { href: "/examples/settings", label: "Settings", icon: SlidersHorizontalIcon, badge: null },
  { href: "/examples/tasks", label: "Tasks", icon: CheckSquareIcon, badge: null },
] as const;

export function ExamplesNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Examples"
      className="flex w-full flex-wrap items-center gap-1.5 rounded-xl border bg-card p-1.5 shadow-xs sm:w-fit"
    >
      {LINKS.map((item) => {
        const active = pathname === item.href;
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex min-h-(--item-h) items-center gap-2 rounded-lg px-3 py-1.5 font-(family-name:--control-font) font-medium text-(length:--control-text) transition-colors duration-150",
              active
                ? "bg-brand-soft text-brand-soft-foreground"
                : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            <Icon aria-hidden="true" className="size-3.5 shrink-0" />
            <span>{item.label}</span>
            {item.badge && (
              <span
                className={cn(
                  "rounded-md px-1.5 py-0.25 font-mono text-[11px] tabular-nums",
                  active
                    ? "bg-brand/15 text-brand-soft-foreground"
                    : "bg-muted text-muted-foreground",
                )}
              >
                {item.badge}
              </span>
            )}
          </Link>
        );
      })}
    </nav>
  );
}
