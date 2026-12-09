import {
  WaterfallAxis as WaterfallAxisPrimitive,
  WaterfallBar as WaterfallBarPrimitive,
  WaterfallCell as WaterfallCellPrimitive,
  WaterfallColumnHeader as WaterfallColumnHeaderPrimitive,
  WaterfallHeaderRow as WaterfallHeaderRowPrimitive,
  WaterfallIndicator as WaterfallIndicatorPrimitive,
  Waterfall as WaterfallPrimitive,
  WaterfallRowHeader as WaterfallRowHeaderPrimitive,
  WaterfallRow as WaterfallRowPrimitive,
} from "@ui-sdk/react/waterfall";
import { ChevronRightIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

const focus =
  "outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-inset";

/**
 * A grid card: a name column and a time column by default. Add columns with `grid-cols-*`; rows
 * line up through subgrid. Name it with `aria-label`.
 */
export function Waterfall({
  className,
  ...props
}: KitProps<ComponentProps<typeof WaterfallPrimitive>>) {
  return (
    <WaterfallPrimitive
      className={cn(
        "@container grid w-full grid-cols-[minmax(0,8.25rem)_minmax(0,1fr)] overflow-hidden rounded-xl border bg-card p-1 text-xs shadow-xs sm:grid-cols-[minmax(0,9rem)_minmax(0,1fr)]",
        className,
      )}
      {...props}
    />
  );
}

export function WaterfallHeaderRow({
  className,
  ...props
}: KitProps<ComponentProps<typeof WaterfallHeaderRowPrimitive>>) {
  return (
    <WaterfallHeaderRowPrimitive
      className={cn("col-span-full mb-1 grid grid-cols-subgrid border-b", className)}
      {...props}
    />
  );
}

export function WaterfallColumnHeader({
  className,
  ...props
}: KitProps<ComponentProps<typeof WaterfallColumnHeaderPrimitive>>) {
  return (
    <WaterfallColumnHeaderPrimitive
      className={cn("relative px-2 py-2 text-left font-medium text-muted-foreground", className)}
      {...props}
    />
  );
}

/** Round times along the top of the time column. It lines up with the bars' inset. */
export function WaterfallAxis({
  className,
  ...props
}: KitProps<ComponentProps<typeof WaterfallAxisPrimitive>>) {
  return (
    <WaterfallAxisPrimitive
      className={cn(
        "absolute inset-x-3 inset-y-0 overflow-hidden [&>*]:absolute [&>*]:inset-y-0 [&>*]:start-(--waterfall-tick) [&>*]:flex [&>*]:items-center [&>*]:whitespace-nowrap [&>*]:border-s [&>*]:ps-1 [&>*]:text-[11px] [&>*]:text-faint [&>*]:tabular-nums [&>*:nth-child(even)]:hidden @[22rem]:[&>*:nth-child(even)]:flex",
        className,
      )}
      {...props}
    />
  );
}

/** One span. It's highlighted on hover and tinted when selected. */
export function WaterfallRow({
  className,
  ...props
}: KitProps<ComponentProps<typeof WaterfallRowPrimitive>>) {
  return (
    <WaterfallRowPrimitive
      className={cn(
        "col-span-full grid min-h-(--item-h) cursor-default grid-cols-subgrid items-center rounded-md transition-colors duration-150 hover:bg-accent data-selected:bg-brand-soft data-selected:text-brand-soft-foreground",
        focus,
        className,
      )}
      {...props}
    />
  );
}

/** The span's name, indented by its depth. Spans with children get a chevron to expand them. */
export function WaterfallRowHeader({
  className,
  ...props
}: KitProps<ComponentProps<typeof WaterfallRowHeaderPrimitive>>) {
  return (
    <WaterfallRowHeaderPrimitive
      className={cn(
        "flex min-w-0 items-center gap-1 self-stretch truncate rounded-md ps-[calc(var(--waterfall-level)_*_0.75rem_-_0.25rem)] pe-2 font-mono not-data-branch:ps-[calc(var(--waterfall-level)_*_0.75rem_+_1rem)]",
        focus,
        className,
      )}
      {...props}
    />
  );
}

export function WaterfallIndicator({
  className,
  ...props
}: KitProps<ComponentProps<typeof WaterfallIndicatorPrimitive>>) {
  return (
    <WaterfallIndicatorPrimitive
      className={cn(
        "flex size-4 shrink-0 items-center justify-center rounded-sm text-muted-foreground transition-transform duration-200 ease-snappy hover:text-foreground data-expanded:rotate-90",
        className,
      )}
      {...props}
    >
      <ChevronRightIcon aria-hidden="true" className="size-3.5" />
    </WaterfallIndicatorPrimitive>
  );
}

export function WaterfallCell({
  className,
  ...props
}: KitProps<ComponentProps<typeof WaterfallCellPrimitive>>) {
  return (
    <WaterfallCellPrimitive
      className={cn(
        "flex items-center self-stretch rounded-md px-2 text-muted-foreground tabular-nums",
        focus,
        className,
      )}
      {...props}
    />
  );
}

/** The span on the time axis, placed by the row's start and size. Nested spans are lighter. */
export function WaterfallBar({
  className,
  ...props
}: KitProps<ComponentProps<typeof WaterfallBarPrimitive>>) {
  return (
    <WaterfallBarPrimitive
      className={cn(
        "relative mx-3 self-stretch rounded-sm before:absolute before:inset-y-[calc(50%_-_0.3125rem)] before:start-(--waterfall-start) before:w-(--waterfall-size) before:min-w-0.5 before:rounded-sm before:bg-brand data-[level=2]:before:bg-brand/60 data-[level=3]:before:bg-brand/40",
        focus,
        className,
      )}
      {...props}
    />
  );
}
