import {
  SliderControl,
  SliderIndicator,
  Slider as SliderPrimitive,
  SliderThumb,
  SliderTrack,
  SliderValue as SliderValuePrimitive,
} from "@ui-sdk/react/slider";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

type SliderProps = KitProps<ComponentProps<typeof SliderPrimitive>> & {
  /** Names the thumb for screen readers. */
  thumbLabel: string;
};

/** A single-value slider. Children (a label row, a value) render above the track. */
export function Slider({ className, thumbLabel, children, ...props }: SliderProps) {
  return (
    <SliderPrimitive className={cn("flex w-full flex-col gap-2", className)} {...props}>
      {children}
      <SliderControl className="flex h-6 w-full touch-none items-center data-disabled:opacity-50">
        <SliderTrack className="relative h-1.5 w-full rounded-full bg-faint/25">
          <SliderIndicator className="h-full rounded-full bg-brand" />
          <SliderThumb
            aria-label={thumbLabel}
            className="size-5 rounded-full border-2 border-brand bg-white shadow-md transition-[scale,box-shadow] duration-150 ease-snappy hover:scale-110 has-focus-visible:ring-4 has-focus-visible:ring-brand/30 data-dragging:scale-120"
          />
        </SliderTrack>
      </SliderControl>
    </SliderPrimitive>
  );
}

export function SliderValue({
  className,
  ...props
}: KitProps<ComponentProps<typeof SliderValuePrimitive>>) {
  return (
    <SliderValuePrimitive
      className={cn("text-muted-foreground text-sm tabular-nums", className)}
      {...props}
    />
  );
}
