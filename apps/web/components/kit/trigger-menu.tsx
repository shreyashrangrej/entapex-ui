import {
  TriggerMenuContent as TriggerMenuContentPrimitive,
  TriggerMenuEmpty as TriggerMenuEmptyPrimitive,
  TriggerMenuInput as TriggerMenuInputPrimitive,
  TriggerMenuItem as TriggerMenuItemPrimitive,
} from "@ui-sdk/react/trigger-menu";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

export {
  TriggerMenu,
  TriggerMenuItemIcon,
  TriggerMenuList,
  TriggerMenuStatus,
} from "@ui-sdk/react/trigger-menu";

/** A textarea like ./textarea's, which grows with what you type. */
export function TriggerMenuInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof TriggerMenuInputPrimitive>>) {
  return (
    <TriggerMenuInputPrimitive
      className={cn(
        fieldControl,
        "field-sizing-content h-auto min-h-20 resize-none py-2",
        className,
      )}
      {...props}
    />
  );
}

/** Pops from the caret and looks like a MenuContent. */
export function TriggerMenuContent({
  className,
  sideOffset = 6,
  ...props
}: KitProps<ComponentProps<typeof TriggerMenuContentPrimitive>>) {
  return (
    <TriggerMenuContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "max-h-[min(18rem,var(--available-height))] min-w-56 origin-(--transform-origin) overflow-y-auto rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg outline-none transition-[opacity,scale] duration-150 ease-snappy data-ending-style:scale-95 data-starting-style:scale-95 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

/** Looks like a MenuItem. */
export function TriggerMenuItem({
  className,
  ...props
}: KitProps<ComponentProps<typeof TriggerMenuItemPrimitive>>) {
  return (
    <TriggerMenuItemPrimitive
      className={cn(
        "flex min-h-(--item-h) cursor-default select-none items-center gap-2 rounded-md px-2 text-(length:--control-text) outline-none transition-colors duration-100 data-disabled:opacity-50 data-highlighted:bg-accent [&_svg]:size-4 [&_svg]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function TriggerMenuEmpty({
  className,
  ...props
}: KitProps<ComponentProps<typeof TriggerMenuEmptyPrimitive>>) {
  return (
    <TriggerMenuEmptyPrimitive
      className={cn("px-2 py-1.5 text-muted-foreground text-sm empty:p-0", className)}
      {...props}
    />
  );
}
