import {
  MenuContent as MenuContentPrimitive,
  MenuItem as MenuItemPrimitive,
  MenuSeparator as MenuSeparatorPrimitive,
  MenuShortcut as MenuShortcutPrimitive,
} from "@ui-sdk/react/menu";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export { Menu, MenuTrigger } from "@ui-sdk/react/menu";

/** Menus keep the browser's popover box, so border, padding and background are set here. */
export function MenuContent({
  className,
  sideOffset = 6,
  ...props
}: KitProps<ComponentProps<typeof MenuContentPrimitive>>) {
  return (
    <MenuContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "min-w-52 origin-(--transform-origin) rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg outline-none transition-[opacity,scale] duration-150 ease-snappy data-ending-style:scale-95 data-starting-style:scale-95 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export function MenuItem({
  className,
  ...props
}: KitProps<ComponentProps<typeof MenuItemPrimitive>>) {
  return (
    <MenuItemPrimitive
      className={cn(
        "flex min-h-(--item-h) cursor-default select-none items-center gap-2 rounded-md px-2 text-(length:--control-text) outline-none transition-colors duration-100 data-disabled:opacity-50 data-highlighted:bg-accent [&_svg]:size-4 [&_svg]:text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function MenuSeparator({
  className,
  ...props
}: KitProps<ComponentProps<typeof MenuSeparatorPrimitive>>) {
  return (
    <MenuSeparatorPrimitive className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
  );
}

export function MenuShortcut({
  className,
  ...props
}: KitProps<ComponentProps<typeof MenuShortcutPrimitive>>) {
  return (
    <MenuShortcutPrimitive
      className={cn("ml-auto text-muted-foreground text-xs tracking-widest", className)}
      {...props}
    />
  );
}
