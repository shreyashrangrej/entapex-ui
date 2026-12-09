import { MenuTrigger } from "@ui-sdk/react/menu";
import { Menubar as MenubarPrimitive } from "@ui-sdk/react/menubar";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

/** Holds Menus from ./menu: their content and items look the same here as anywhere else. */
export function Menubar({
  className,
  ...props
}: KitProps<ComponentProps<typeof MenubarPrimitive>>) {
  return (
    <MenubarPrimitive
      className={cn(
        "flex w-fit items-center gap-1 rounded-xl border bg-card p-1 shadow-xs data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

/** A Menu's trigger, styled as a menubar entry. */
export function MenubarTrigger({
  className,
  ...props
}: KitProps<ComponentProps<typeof MenuTrigger>>) {
  return (
    <MenuTrigger
      className={cn(
        "inline-flex h-[calc(var(--control-h)_-_0.5rem)] cursor-default select-none items-center rounded-lg px-[calc(var(--control-px)_*_0.75)] font-(family-name:--control-font) font-medium text-(length:--control-text) transition-colors duration-150 hover:bg-accent focus-visible:bg-accent data-disabled:opacity-50 data-open:bg-accent",
        className,
      )}
      {...props}
    />
  );
}
