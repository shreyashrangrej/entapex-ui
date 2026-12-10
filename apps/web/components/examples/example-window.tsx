import type { ReactNode } from "react";

/** The frame every example screen sits in, so it reads as an app inside the page. */
export function ExampleWindow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <section
      aria-label={label}
      className="relative w-full overflow-hidden rounded-2xl border bg-background shadow-sm"
    >
      {children}
    </section>
  );
}
