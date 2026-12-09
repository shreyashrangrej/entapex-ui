import {
  HoverCardContent as HoverCardContentPrimitive,
  HoverCardTrigger as HoverCardTriggerPrimitive,
} from "@ui-sdk/react/hover-card";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export { HoverCard } from "@ui-sdk/react/hover-card";

/** A link that previews where it goes when you pause on it. */
export function HoverCardTrigger({
  className,
  ...props
}: KitProps<ComponentProps<typeof HoverCardTriggerPrimitive>>) {
  return (
    <HoverCardTriggerPrimitive
      className={cn(
        "font-medium text-brand underline-offset-4 hover:underline data-open:underline",
        className,
      )}
      {...props}
    />
  );
}

export function HoverCardContent({
  className,
  sideOffset = 8,
  ...props
}: KitProps<ComponentProps<typeof HoverCardContentPrimitive>>) {
  return (
    <HoverCardContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "w-72 origin-(--transform-origin) rounded-xl border bg-popover p-(--surface-p) text-popover-foreground text-sm shadow-lg outline-none transition-[opacity,scale,translate] duration-200 ease-snappy data-ending-style:scale-95 data-starting-style:scale-95 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}
