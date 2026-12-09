import Link from "next/link";
import { buttonStyles } from "@/components/kit/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-2 px-4 sm:px-6">
        <Link href="/" className="mr-auto flex items-center gap-2 rounded-md font-semibold">
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6 text-brand">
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
        <nav aria-label="Main" className="flex items-center gap-1">
          <Link href="/components" className={buttonStyles({ variant: "ghost", size: "sm" })}>
            Components
          </Link>
          <a
            href="https://ui-sdk.dev/docs/react"
            className={buttonStyles({ variant: "ghost", size: "sm", className: "max-sm:hidden" })}
          >
            ui-sdk docs
          </a>
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}
