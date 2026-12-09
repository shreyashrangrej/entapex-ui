"use client";

import { DateInput as DateInputPrimitive, DateInputSegment } from "@ui-sdk/react/date-input";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

/** A field box around segments; it rings while any segment has focus. Shared with Time Input. */
export const segmentedField = cn(
  fieldControl,
  "inline-flex w-fit items-center tabular-nums has-focus-visible:border-brand has-focus-visible:ring-4 has-focus-visible:ring-brand/15",
);

/** A segment you type in: the focused one fills with soft brand. Shared with Time Input. */
export const editableSegment =
  "h-[calc(var(--control-h)_-_0.75rem)] w-[calc(2ch_+_4px)] rounded-sm bg-transparent px-0.5 text-center caret-transparent outline-none transition-colors duration-100 placeholder:text-faint selection:bg-transparent focus:bg-brand-soft focus:text-brand-soft-foreground data-[type=dayPeriod]:w-[calc(2.6ch_+_4px)] data-[type=year]:w-[calc(4ch_+_4px)]";

/** The slashes, dots or colons between segments. */
export const literalSegment = "whitespace-pre px-px text-faint";

/** Each part of the date is its own small input, in the order the locale writes it. */
export function DateInput({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof DateInputPrimitive>>) {
  return (
    <DateInputPrimitive className={cn(segmentedField, className)} {...props}>
      {children ??
        (({ segments }) =>
          segments.map((segment) => (
            <DateInputSegment
              key={segment.key}
              segment={segment}
              className={segment.editable ? editableSegment : literalSegment}
            />
          )))}
    </DateInputPrimitive>
  );
}
