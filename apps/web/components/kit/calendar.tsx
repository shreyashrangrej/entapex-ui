"use client";

import {
  CalendarDay as CalendarDayPrimitive,
  CalendarGrid as CalendarGridPrimitive,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  Calendar as CalendarPrimitive,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/calendar";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button";
import type { KitProps } from "./types";

/** A month on a card. Put a CalendarHeader and a CalendarGrid inside. */
export function Calendar({
  className,
  ...props
}: KitProps<ComponentProps<typeof CalendarPrimitive>>) {
  return (
    <CalendarPrimitive
      className={cn(
        "flex w-fit flex-col gap-3 rounded-xl border bg-card p-(--surface-p) text-card-foreground shadow-xs",
        className,
      )}
      {...props}
    />
  );
}

const stepButton = cn(
  buttonStyles({ variant: "ghost", size: "icon" }),
  "size-[calc(var(--control-h)_-_0.25rem)] text-muted-foreground hover:text-foreground rtl:[&_svg]:-scale-x-100",
);

/** Previous, the month's name and Next, in a row. Also used inside a Date Picker. */
export function CalendarHeader({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("flex items-center justify-between gap-2", className)} {...props}>
      <CalendarPrevious className={stepButton}>
        <ChevronLeftIcon aria-hidden="true" />
      </CalendarPrevious>
      <CalendarHeading className="font-medium text-sm" />
      <CalendarNext className={stepButton}>
        <ChevronRightIcon aria-hidden="true" />
      </CalendarNext>
    </div>
  );
}

/** Ranges join into one band: the ends are brand, the days between are soft brand. */
export function CalendarDay({
  className,
  ...props
}: KitProps<ComponentProps<typeof CalendarDayPrimitive>>) {
  return (
    <CalendarDayPrimitive
      className={cn(
        "size-(--control-h) cursor-default rounded-lg p-0 text-center text-(length:--control-text) tabular-nums outline-none transition-[background-color,color,scale] duration-150 ease-snappy not-data-selected:not-data-preview:hover:bg-accent focus-visible:ring-2 focus-visible:ring-brand/50 active:scale-90",
        // Today is underlined, not coloured, so it reads on any of the fills below.
        "data-today:font-semibold data-today:underline data-today:decoration-2 data-today:underline-offset-4 data-outside:not-data-selected:text-faint data-unavailable:text-faint data-unavailable:line-through data-disabled:pointer-events-none data-disabled:opacity-40",
        "data-range-middle:rounded-none data-range-middle:bg-brand-soft data-range-middle:text-brand-soft-foreground data-preview:not-data-range-start:not-data-range-end:rounded-none data-preview:not-data-range-start:not-data-range-end:bg-brand-soft data-preview:not-data-range-start:not-data-range-end:text-brand-soft-foreground",
        "data-selected:not-data-range-middle:bg-brand data-selected:not-data-range-middle:text-brand-foreground data-range-start:bg-brand data-range-start:text-brand-foreground data-range-end:bg-brand data-range-end:text-brand-foreground data-range-start:not-data-range-end:rounded-e-none data-range-end:not-data-range-start:rounded-s-none",
        className,
      )}
      {...props}
    />
  );
}

/** One month: weekday names over the weeks. `offset` picks which of the months shown. */
export function CalendarGrid({
  className,
  ...props
}: KitProps<ComponentProps<typeof CalendarGridPrimitive>>) {
  return (
    <CalendarGridPrimitive
      className={cn("border-separate border-spacing-x-0 border-spacing-y-0.5", className)}
      {...props}
    >
      <CalendarWeekdays>
        {(index) => (
          <CalendarWeekday index={index} className="h-6 font-normal text-faint text-xs" />
        )}
      </CalendarWeekdays>
      <CalendarWeeks>{(cell) => <CalendarDay value={cell.date} />}</CalendarWeeks>
    </CalendarGridPrimitive>
  );
}
