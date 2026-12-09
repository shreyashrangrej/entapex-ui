import {
  SegmentedControlIndicator,
  SegmentedControlItem as SegmentedControlItemPrimitive,
  SegmentedControl as SegmentedControlPrimitive,
} from "@ui-sdk/react/segmented-control";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

/** A track with a thumb that glides behind the checked item. */
export function SegmentedControl({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof SegmentedControlPrimitive>>) {
  return (
    <SegmentedControlPrimitive
      className={cn("relative inline-flex items-center rounded-xl bg-muted p-1", className)}
      {...props}
    >
      <SegmentedControlIndicator className="absolute top-(--segmented-control-indicator-top) left-(--segmented-control-indicator-left) h-(--segmented-control-indicator-height) w-(--segmented-control-indicator-width) rounded-lg bg-background shadow-sm ring-1 ring-border transition-[left,width] duration-250 ease-snappy not-data-visible:opacity-0 data-[activation-direction=none]:transition-none" />
      {children}
    </SegmentedControlPrimitive>
  );
}

export function SegmentedControlItem({
  className,
  ...props
}: KitProps<ComponentProps<typeof SegmentedControlItemPrimitive>>) {
  return (
    <SegmentedControlItemPrimitive
      className={cn(
        "relative z-10 inline-flex h-[calc(var(--control-h)_-_0.5rem)] flex-1 items-center justify-center gap-2 rounded-lg px-[calc(var(--control-px)_*_0.75)] font-(family-name:--control-font) font-medium text-(length:--control-text) text-muted-foreground transition-colors duration-200 hover:text-foreground data-checked:text-foreground data-disabled:opacity-50 [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}
