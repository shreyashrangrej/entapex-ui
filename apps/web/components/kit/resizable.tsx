import {
  ResizableHandle as ResizableHandlePrimitive,
  Resizable as ResizablePrimitive,
} from "@ui-sdk/react/resizable";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export { ResizablePanel } from "@ui-sdk/react/resizable";

/** Fills its parent, so give the parent a size. Panels sit in a row, or a column when vertical. */
export function Resizable({
  className,
  ...props
}: KitProps<ComponentProps<typeof ResizablePrimitive>>) {
  return <ResizablePrimitive className={cn("size-full", className)} {...props} />;
}

/**
 * A hairline with a grip. It turns brand on hover, while dragged and on keyboard focus; its hit
 * area is wider than the line. Name it with `aria-label`.
 */
export function ResizableHandle({
  className,
  ...props
}: KitProps<ComponentProps<typeof ResizableHandlePrimitive>>) {
  return (
    <ResizableHandlePrimitive
      className={cn(
        "group relative flex items-center justify-center bg-border outline-none transition-colors duration-150 ease-snappy focus-visible:bg-brand data-[orientation=horizontal]:w-px data-[orientation=vertical]:h-px data-disabled:opacity-50 data-dragging:bg-brand data-hovering:bg-brand/60",
        className,
      )}
      {...props}
    >
      <div
        aria-hidden="true"
        className="z-10 rounded-full border bg-card shadow-xs transition-[background-color,border-color,scale] duration-150 ease-snappy group-focus-visible:border-brand group-data-[orientation=horizontal]:h-6 group-data-[orientation=vertical]:h-1.5 group-data-[orientation=horizontal]:w-1.5 group-data-[orientation=vertical]:w-6 group-data-dragging:scale-110 group-data-dragging:border-brand group-data-dragging:bg-brand group-data-hovering:border-brand"
      />
    </ResizableHandlePrimitive>
  );
}
