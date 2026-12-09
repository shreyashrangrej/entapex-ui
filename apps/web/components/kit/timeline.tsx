import {
  TimelineConnector as TimelineConnectorPrimitive,
  TimelineDescription as TimelineDescriptionPrimitive,
  TimelineItem as TimelineItemPrimitive,
  TimelineMarker as TimelineMarkerPrimitive,
  Timeline as TimelinePrimitive,
  TimelineTime as TimelineTimePrimitive,
  TimelineTitle as TimelineTitlePrimitive,
} from "@ui-sdk/react/timeline";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

/** A vertical list of events. Name it with `aria-label`; the arrow keys move between events. */
export function Timeline({
  className,
  ...props
}: KitProps<ComponentProps<typeof TimelinePrimitive>>) {
  return <TimelinePrimitive className={cn("flex w-full flex-col", className)} {...props} />;
}

/** A grid: the marker in the first column, the title and time beside it, the description below. */
export function TimelineItem({
  className,
  ...props
}: KitProps<ComponentProps<typeof TimelineItemPrimitive>>) {
  return (
    <TimelineItemPrimitive
      className={cn(
        "group/item relative grid grid-cols-[auto_minmax(0,1fr)_auto] gap-x-3 gap-y-0.5 rounded-lg pb-6 outline-none last:pb-0 focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-4 focus-visible:ring-offset-card",
        className,
      )}
      {...props}
    />
  );
}

/** A dot: filled when complete, ringed when current, hollow when upcoming. Icons fit inside. */
export function TimelineMarker({
  className,
  ...props
}: KitProps<ComponentProps<typeof TimelineMarkerPrimitive>>) {
  return (
    <TimelineMarkerPrimitive
      className={cn(
        "relative z-10 row-span-2 flex size-5 items-center justify-center rounded-full border-2 border-faint/40 bg-card text-brand-foreground transition-colors duration-300 ease-snappy data-complete:border-brand data-current:border-brand data-complete:bg-brand data-current:ring-4 data-current:ring-brand/15 data-current:after:size-2 data-current:after:rounded-full data-current:after:bg-brand [&_svg]:size-3 [&_svg]:stroke-3",
        className,
      )}
      {...props}
    />
  );
}

/** The line down to the next event, solid brand after a completed one. Hidden on the last. */
export function TimelineConnector({
  className,
  ...props
}: KitProps<ComponentProps<typeof TimelineConnectorPrimitive>>) {
  return (
    <TimelineConnectorPrimitive
      className={cn(
        "absolute top-6 bottom-1 left-[calc(0.625rem_-_1px)] w-0.5 rounded-full bg-faint/25 group-last/item:hidden data-complete:bg-brand",
        className,
      )}
      {...props}
    />
  );
}

export function TimelineTitle({
  className,
  ...props
}: KitProps<ComponentProps<typeof TimelineTitlePrimitive>>) {
  return (
    <TimelineTitlePrimitive
      className={cn(
        "col-start-2 font-medium text-(length:--control-text) leading-5 data-upcoming:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function TimelineTime({
  className,
  ...props
}: KitProps<ComponentProps<typeof TimelineTimePrimitive>>) {
  return (
    <TimelineTimePrimitive
      className={cn(
        "col-start-3 row-start-1 whitespace-nowrap text-muted-foreground text-xs leading-5 tabular-nums",
        className,
      )}
      {...props}
    />
  );
}

export function TimelineDescription({
  className,
  ...props
}: KitProps<ComponentProps<typeof TimelineDescriptionPrimitive>>) {
  return (
    <TimelineDescriptionPrimitive
      className={cn("col-span-2 col-start-2 text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}
