import {
  ToggleGroup as ToggleGroupPrimitive,
  Toggle as TogglePrimitive,
} from "@ui-sdk/react/toggle";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export function ToggleGroup({
  className,
  ...props
}: KitProps<ComponentProps<typeof ToggleGroupPrimitive>>) {
  return (
    <ToggleGroupPrimitive
      className={cn(
        "inline-flex items-center gap-1 rounded-xl border bg-card p-1 shadow-xs",
        className,
      )}
      {...props}
    />
  );
}

/** Works alone or in a ToggleGroup. Pressed toggles take the brand tint. */
export function Toggle({ className, ...props }: KitProps<ComponentProps<typeof TogglePrimitive>>) {
  return (
    <TogglePrimitive
      className={cn(
        "inline-flex h-8 min-w-8 items-center justify-center gap-2 rounded-lg px-2 font-medium text-muted-foreground text-sm transition-[background-color,color,scale] duration-150 ease-snappy hover:bg-accent hover:text-foreground active:scale-95 data-disabled:opacity-50 data-pressed:bg-brand-soft data-pressed:text-brand-soft-foreground [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}
