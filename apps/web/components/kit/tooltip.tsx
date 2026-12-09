import { TooltipContent as TooltipContentPrimitive } from "@ui-sdk/react/tooltip";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export { Tooltip, TooltipTrigger } from "@ui-sdk/react/tooltip";

/** Pops from its trigger; the next tooltip in a group opens instantly, without motion. */
export function TooltipContent({
  className,
  sideOffset = 6,
  ...props
}: KitProps<ComponentProps<typeof TooltipContentPrimitive>>) {
  return (
    <TooltipContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "origin-(--transform-origin) rounded-md bg-foreground px-2 py-1 font-medium text-background text-xs shadow-md transition-[opacity,scale] duration-150 ease-snappy data-instant:transition-none data-starting-style:scale-90 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}
