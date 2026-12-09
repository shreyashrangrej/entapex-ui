import {
  ScrollAreaContent,
  ScrollArea as ScrollAreaPrimitive,
  ScrollAreaScrollbar,
  ScrollAreaThumb,
  ScrollAreaViewport,
} from "@ui-sdk/react/scroll-area";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

const scrollbar =
  "flex touch-none select-none p-0.5 opacity-0 transition-opacity duration-200 ease-snappy data-[orientation=horizontal]:h-2.5 data-[orientation=vertical]:w-2.5 data-visible:opacity-100";
const thumb = "flex-1 rounded-full bg-faint/40 transition-colors duration-150 hover:bg-faint/70";

type ScrollAreaProps = KitProps<ComponentProps<typeof ScrollAreaPrimitive>> & {
  /** Names the scrolling region for screen readers. */
  label?: string;
};

/**
 * Native scrolling with thin overlay scrollbars that fade in while you scroll or hover. Size the
 * root (a height or max-height); the viewport fills it.
 */
export function ScrollArea({ className, children, label, ...props }: ScrollAreaProps) {
  return (
    <ScrollAreaPrimitive
      className={cn("relative flex flex-col overflow-hidden", className)}
      {...props}
    >
      <ScrollAreaViewport
        role={label ? "region" : undefined}
        aria-label={label}
        className="size-full max-h-[inherit] rounded-[inherit] outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-inset"
      >
        <ScrollAreaContent>{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar orientation="vertical" className={scrollbar}>
        <ScrollAreaThumb className={thumb} />
      </ScrollAreaScrollbar>
      <ScrollAreaScrollbar orientation="horizontal" className={scrollbar}>
        <ScrollAreaThumb className={thumb} />
      </ScrollAreaScrollbar>
    </ScrollAreaPrimitive>
  );
}
