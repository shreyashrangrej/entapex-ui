import {
  ColorPickerArea as ColorPickerAreaPrimitive,
  ColorPickerAreaThumb,
  ColorPickerEyeDropper as ColorPickerEyeDropperPrimitive,
  ColorPickerInput as ColorPickerInputPrimitive,
  ColorPicker as ColorPickerPrimitive,
  ColorPickerSlider as ColorPickerSliderPrimitive,
  ColorPickerSliderThumb,
  ColorPickerSwatches as ColorPickerSwatchesPrimitive,
  ColorPickerSwatchItem as ColorPickerSwatchItemPrimitive,
  ColorPickerSwatch as ColorPickerSwatchPrimitive,
} from "@ui-sdk/react/color-picker";
import { PipetteIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

/** White ring and a neutral shadow, so the thumb reads on any colour. */
const thumb =
  "size-5 rounded-full border-2 border-white bg-(--color-picker-color) shadow-[0_0_0_1px_rgb(0_0_0/0.22),0_2px_4px_rgb(0_0_0/0.2)] outline-none transition-shadow duration-150 ease-snappy focus-visible:ring-4 focus-visible:ring-brand/30";

export function ColorPicker({
  className,
  ...props
}: KitProps<ComponentProps<typeof ColorPickerPrimitive>>) {
  return (
    <ColorPickerPrimitive
      className={cn("flex w-64 max-w-full flex-col gap-3", className)}
      {...props}
    />
  );
}

/** Saturation across, brightness up, with its thumb. */
export function ColorPickerArea({
  className,
  ...props
}: KitProps<ComponentProps<typeof ColorPickerAreaPrimitive>>) {
  return (
    <ColorPickerAreaPrimitive
      className={cn(
        "h-40 w-full cursor-crosshair rounded-lg inset-ring inset-ring-border [background:var(--color-area-background)] data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <ColorPickerAreaThumb className={cn(thumb, "-translate-x-1/2 -translate-y-1/2")} />
    </ColorPickerAreaPrimitive>
  );
}

/** One channel, like hue, with its thumb. The thumb stays inside the track at both ends. */
export function ColorPickerSlider({
  className,
  ...props
}: KitProps<ComponentProps<typeof ColorPickerSliderPrimitive>>) {
  return (
    <ColorPickerSliderPrimitive
      className={cn(
        "h-3 w-full rounded-full inset-ring inset-ring-border [background:var(--color-slider-background)] data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <ColorPickerSliderThumb
        className={cn(
          thumb,
          "top-1/2 translate-x-[calc(var(--color-slider-thumb-position)_*_-1)] -translate-y-1/2 rtl:translate-x-(--color-slider-thumb-position)",
        )}
      />
    </ColorPickerSliderPrimitive>
  );
}

/** The current colour, named for screen readers. */
export function ColorPickerSwatch({
  className,
  ...props
}: KitProps<ComponentProps<typeof ColorPickerSwatchPrimitive>>) {
  return (
    <ColorPickerSwatchPrimitive
      className={cn(
        "size-(--control-h) shrink-0 rounded-lg bg-(--color-picker-color) inset-ring inset-ring-border",
        className,
      )}
      {...props}
    />
  );
}

/** Reads any CSS colour on Enter or blur. */
export function ColorPickerInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof ColorPickerInputPrimitive>>) {
  return (
    <ColorPickerInputPrimitive
      className={cn(fieldControl, "font-mono tabular-nums", className)}
      {...props}
    />
  );
}

/** Hidden in browsers that can't pick from the screen. */
export function ColorPickerEyeDropper({
  className,
  ...props
}: KitProps<ComponentProps<typeof ColorPickerEyeDropperPrimitive>>) {
  return (
    <ColorPickerEyeDropperPrimitive
      aria-label="Pick from screen"
      className={cn(
        buttonStyles({ variant: "outline", size: "icon" }),
        "data-unsupported:hidden",
        className,
      )}
      {...props}
    >
      <PipetteIcon aria-hidden="true" />
    </ColorPickerEyeDropperPrimitive>
  );
}

export function ColorPickerSwatches({
  className,
  ...props
}: KitProps<ComponentProps<typeof ColorPickerSwatchesPrimitive>>) {
  return (
    <ColorPickerSwatchesPrimitive className={cn("grid grid-cols-8 gap-2", className)} {...props} />
  );
}

/** A preset. The chosen one gets an outline; each one pops a little on hover. */
export function ColorPickerSwatchItem({
  className,
  ...props
}: KitProps<ComponentProps<typeof ColorPickerSwatchItemPrimitive>>) {
  return (
    <ColorPickerSwatchItemPrimitive
      className={cn(
        "aspect-square rounded-full bg-(--color-picker-color) inset-ring inset-ring-border outline-none transition-[scale,box-shadow] duration-200 ease-spring hover:scale-110 focus-visible:ring-4 focus-visible:ring-brand/30 data-selected:outline-2 data-selected:outline-foreground data-selected:outline-solid data-selected:outline-offset-2 data-disabled:pointer-events-none",
        className,
      )}
      {...props}
    />
  );
}
