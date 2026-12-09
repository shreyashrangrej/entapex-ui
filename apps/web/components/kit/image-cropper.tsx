import {
  ImageCropperFlip as ImageCropperFlipPrimitive,
  ImageCropperGrid as ImageCropperGridPrimitive,
  ImageCropperHandle as ImageCropperHandlePrimitive,
  ImageCropperImage as ImageCropperImagePrimitive,
  ImageCropper as ImageCropperPrimitive,
  ImageCropperRotate as ImageCropperRotatePrimitive,
  ImageCropperSelection as ImageCropperSelectionPrimitive,
  ImageCropperViewport as ImageCropperViewportPrimitive,
  ImageCropperZoom as ImageCropperZoomPrimitive,
} from "@ui-sdk/react/image-cropper";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button";
import type { KitProps } from "./types";

const tool = buttonStyles({ variant: "outline", size: "sm" });

/** Name it with `aria-label`, like "Profile photo". */
export function ImageCropper({
  className,
  ...props
}: KitProps<ComponentProps<typeof ImageCropperPrimitive>>) {
  return (
    <ImageCropperPrimitive className={cn("flex w-full flex-col gap-3", className)} {...props} />
  );
}

/** Takes the image's shape once it loads; a frame is square. */
export function ImageCropperViewport({
  className,
  ...props
}: KitProps<ComponentProps<typeof ImageCropperViewportPrimitive>>) {
  return (
    <ImageCropperViewportPrimitive
      className={cn(
        "aspect-[var(--image-cropper-aspect-ratio,3/2)] w-full touch-none select-none rounded-xl bg-muted data-[mode=frame]:aspect-square data-[mode=frame]:p-6 data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

/** Fades in once loaded. Give it `alt`. */
export function ImageCropperImage({
  className,
  ...props
}: KitProps<ComponentProps<typeof ImageCropperImagePrimitive>>) {
  return (
    <ImageCropperImagePrimitive
      className={cn(
        "pointer-events-none block size-full object-contain transition-opacity duration-300 ease-snappy data-loading:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

/** A white outline that dims the image around it. */
export function ImageCropperSelection({
  className,
  ...props
}: KitProps<ComponentProps<typeof ImageCropperSelectionPrimitive>>) {
  return (
    <ImageCropperSelectionPrimitive
      className={cn(
        "cursor-move shadow-[0_0_0_100vmax_rgb(0_0_0/0.45)] outline-1 outline-white/90 outline-solid focus-visible:outline-2 data-[shape=circle]:rounded-full data-[mode=frame]:cursor-grab data-dragging:cursor-grabbing",
        className,
      )}
      {...props}
    />
  );
}

/** Rule-of-thirds lines, shown only while dragging. */
export function ImageCropperGrid({
  className,
  ...props
}: KitProps<ComponentProps<typeof ImageCropperGridPrimitive>>) {
  return (
    <ImageCropperGridPrimitive
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-200 ease-snappy before:absolute before:inset-x-1/3 before:inset-y-0 before:border-white/60 before:border-x after:absolute after:inset-x-0 after:inset-y-1/3 after:border-white/60 after:border-y data-dragging:opacity-100",
        className,
      )}
      {...props}
    />
  );
}

/** A white square on an edge or corner, with a hit area larger than the square. */
export function ImageCropperHandle({
  className,
  ...props
}: KitProps<ComponentProps<typeof ImageCropperHandlePrimitive>>) {
  return (
    <ImageCropperHandlePrimitive
      className={cn(
        "-translate-x-1/2 -translate-y-1/2 size-6 outline-none after:absolute after:inset-[calc(50%_-_0.3125rem)] after:rounded-xs after:bg-white after:shadow-[0_0_0_1px_rgb(0_0_0/0.4)] after:transition-[scale] after:duration-150 after:ease-spring hover:after:scale-125 focus-visible:after:ring-4 focus-visible:after:ring-brand/50 data-dragging:after:scale-125 data-[position=e]:cursor-ew-resize data-[position=n]:cursor-ns-resize data-[position=ne]:cursor-nesw-resize data-[position=nw]:cursor-nwse-resize data-[position=s]:cursor-ns-resize data-[position=se]:cursor-nwse-resize data-[position=sw]:cursor-nesw-resize data-[position=w]:cursor-ew-resize",
        className,
      )}
      {...props}
    />
  );
}

/** A native range input, tinted with the brand colour. */
export function ImageCropperZoom({
  className,
  ...props
}: KitProps<ComponentProps<typeof ImageCropperZoomPrimitive>>) {
  return (
    <ImageCropperZoomPrimitive
      className={cn("h-1.5 min-w-0 flex-1 cursor-pointer accent-brand", className)}
      {...props}
    />
  );
}

export function ImageCropperRotate({
  className,
  ...props
}: KitProps<ComponentProps<typeof ImageCropperRotatePrimitive>>) {
  return <ImageCropperRotatePrimitive className={cn(tool, className)} {...props} />;
}

export function ImageCropperFlip({
  className,
  ...props
}: KitProps<ComponentProps<typeof ImageCropperFlipPrimitive>>) {
  return <ImageCropperFlipPrimitive className={cn(tool, className)} {...props} />;
}
