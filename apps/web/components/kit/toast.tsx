"use client";

import {
  ToastClose,
  ToastDescription,
  Toast as ToastPrimitive,
  ToastRegion,
  ToastTitle,
} from "@ui-sdk/react/toast";
import { XIcon } from "lucide-react";

export { toast } from "@ui-sdk/react/toast";

/**
 * Place once near the app root, then call `toast("Saved")` from anywhere. Toasts stack at the
 * bottom right, fan out on hover, and swipe away. Positions come from ui-sdk's variables:
 * --toast-index (0 = newest), --toast-offset, --toast-height and the region's heights.
 */
export function Toaster() {
  return (
    <ToastRegion
      side="bottom"
      align="end"
      className="fixed inset-auto right-0 bottom-0 z-60 m-4 h-(--toast-front-height) w-88 max-w-[calc(100vw-2rem)] overflow-visible border-0 bg-transparent p-0 transition-[height] duration-300 ease-snappy data-expanded:h-[calc(var(--toast-stack-height)_+_(var(--toast-count)_-_1)_*_12px)]"
    >
      {() => (
        <ToastPrimitive className="absolute inset-x-0 bottom-0 z-[calc(100_-_var(--toast-index))] flex h-(--toast-height) select-none items-start gap-3 overflow-hidden rounded-xl border bg-popover p-(--surface-p) text-popover-foreground shadow-lg transition-[translate,scale,opacity,height] duration-300 ease-snappy [--y:calc(var(--toast-index)_*_-12px)] [scale:calc(1_-_var(--toast-index)_*_0.05)] [translate:var(--toast-swipe-x,0px)_calc(var(--y)_+_var(--toast-swipe-y,0px))] not-data-expanded:not-data-front:h-(--toast-front-height) data-expanded:[--y:calc(-1_*_(var(--toast-offset)_+_var(--toast-index)_*_12px))] data-expanded:[scale:1] data-ending-style:opacity-0 data-starting-style:not-data-front:opacity-0 data-starting-style:data-front:[--y:100%] data-starting-style:transition-none data-swiping:transition-none">
          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <ToastTitle className="font-medium text-sm" />
            <ToastDescription className="text-muted-foreground text-sm" />
          </div>
          <ToastClose
            aria-label="Dismiss"
            className="-m-1 rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
          >
            <XIcon aria-hidden="true" className="size-4" />
          </ToastClose>
        </ToastPrimitive>
      )}
    </ToastRegion>
  );
}
