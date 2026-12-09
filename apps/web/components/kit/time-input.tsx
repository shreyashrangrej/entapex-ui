"use client";

import { TimeInput as TimeInputPrimitive, TimeInputSegment } from "@ui-sdk/react/time-input";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { editableSegment, literalSegment, segmentedField } from "./date-input";
import type { KitProps } from "./types";

/** Hour, minute and, on a 12-hour clock, AM or PM, each its own small input. */
export function TimeInput({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof TimeInputPrimitive>>) {
  return (
    <TimeInputPrimitive className={cn(segmentedField, className)} {...props}>
      {children ??
        (({ segments }) =>
          segments.map((segment) => (
            <TimeInputSegment
              key={segment.key}
              segment={segment}
              className={segment.editable ? editableSegment : literalSegment}
            />
          )))}
    </TimeInputPrimitive>
  );
}
