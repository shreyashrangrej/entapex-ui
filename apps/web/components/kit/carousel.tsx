import {
  CarouselIndicatorGroup as CarouselIndicatorGroupPrimitive,
  CarouselIndicator as CarouselIndicatorPrimitive,
  CarouselItem as CarouselItemPrimitive,
  CarouselNext as CarouselNextPrimitive,
  CarouselPrevious as CarouselPreviousPrimitive,
  Carousel as CarouselPrimitive,
  CarouselViewport as CarouselViewportPrimitive,
} from "@ui-sdk/react/carousel";
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button";
import type { KitProps } from "./types";

export { CarouselContent } from "@ui-sdk/react/carousel";

const step = cn(
  buttonStyles({ variant: "outline", size: "icon" }),
  "rounded-full data-disabled:pointer-events-none data-disabled:opacity-40",
);

/** Name it with `aria-label`, like "Release highlights". */
export function Carousel({
  className,
  ...props
}: KitProps<ComponentProps<typeof CarouselPrimitive>>) {
  return <CarouselPrimitive className={cn("flex w-full flex-col gap-3", className)} {...props} />;
}

/** The scrolling window. It pages with a spring on the buttons, the arrow keys and the dots. */
export function CarouselViewport({
  className,
  ...props
}: KitProps<ComponentProps<typeof CarouselViewportPrimitive>>) {
  return (
    <CarouselViewportPrimitive
      className={cn(
        "rounded-xl outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-brand/40 data-dragging:cursor-grabbing",
        className,
      )}
      {...props}
    />
  );
}

/** One slide, a full view wide. For a gap between slides, put it on CarouselContent. */
export function CarouselItem({
  className,
  ...props
}: KitProps<ComponentProps<typeof CarouselItemPrimitive>>) {
  return <CarouselItemPrimitive className={cn("min-w-0 basis-full", className)} {...props} />;
}

export function CarouselPrevious({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof CarouselPreviousPrimitive>>) {
  return (
    <CarouselPreviousPrimitive
      aria-label="Previous slide"
      className={cn(step, className)}
      {...props}
    >
      {children ?? <ChevronLeftIcon aria-hidden="true" />}
    </CarouselPreviousPrimitive>
  );
}

export function CarouselNext({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof CarouselNextPrimitive>>) {
  return (
    <CarouselNextPrimitive aria-label="Next slide" className={cn(step, className)} {...props}>
      {children ?? <ChevronRightIcon aria-hidden="true" />}
    </CarouselNextPrimitive>
  );
}

/** A tablist of dots. Name it with `aria-label`, like "Choose a slide". */
export function CarouselIndicatorGroup({
  className,
  ...props
}: KitProps<ComponentProps<typeof CarouselIndicatorGroupPrimitive>>) {
  return (
    <CarouselIndicatorGroupPrimitive
      className={cn("flex items-center justify-center gap-2", className)}
      {...props}
    />
  );
}

/** A dot that stretches into a pill on the current page. Its hit area is larger than the dot. */
export function CarouselIndicator({
  className,
  ...props
}: KitProps<ComponentProps<typeof CarouselIndicatorPrimitive>>) {
  return (
    <CarouselIndicatorPrimitive
      className={cn(
        "relative h-2 w-2 rounded-full bg-faint/40 transition-[width,background-color] duration-300 ease-snappy before:absolute before:-inset-2 hover:bg-faint/70 data-selected:w-6 data-selected:bg-brand",
        className,
      )}
      {...props}
    />
  );
}
