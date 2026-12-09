import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ExampleWindowProps = {
  children: ReactNode;
  label: string;
  className?: string;
};

/** Framed app window shared by every full-screen example. */
export function ExampleWindow({ children, label, className }: ExampleWindowProps) {
  return (
    <section
      aria-label={label}
      className={cn(
        "min-h-[44rem] w-full overflow-hidden rounded-2xl border bg-background shadow-sm",
        className,
      )}
    >
      {children}
    </section>
  );
}
