import {
  PopoverContent as PopoverContentPrimitive,
  PopoverDescription as PopoverDescriptionPrimitive,
  PopoverTitle as PopoverTitlePrimitive,
} from "@ui-sdk/react/popover";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export { Popover, PopoverClose, PopoverTrigger } from "@ui-sdk/react/popover";

/** Grows out of its trigger. */
export function PopoverContent({
  className,
  sideOffset = 8,
  ...props
}: KitProps<ComponentProps<typeof PopoverContentPrimitive>>) {
  return (
    <PopoverContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "flex w-72 origin-(--transform-origin) flex-col gap-2 rounded-xl border bg-popover p-(--surface-p) text-popover-foreground text-sm shadow-lg outline-none transition-[opacity,scale] duration-200 ease-snappy data-ending-style:scale-95 data-starting-style:scale-95 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export function PopoverTitle({
  className,
  ...props
}: KitProps<ComponentProps<typeof PopoverTitlePrimitive>>) {
  return <PopoverTitlePrimitive className={cn("font-medium", className)} {...props} />;
}

export function PopoverDescription({
  className,
  ...props
}: KitProps<ComponentProps<typeof PopoverDescriptionPrimitive>>) {
  return (
    <PopoverDescriptionPrimitive className={cn("text-muted-foreground", className)} {...props} />
  );
}
