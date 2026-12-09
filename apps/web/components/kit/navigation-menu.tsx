import {
  NavigationMenuContent as NavigationMenuContentPrimitive,
  NavigationMenuLink as NavigationMenuLinkPrimitive,
  NavigationMenuList as NavigationMenuListPrimitive,
  NavigationMenu as NavigationMenuPrimitive,
  NavigationMenuTrigger as NavigationMenuTriggerPrimitive,
  NavigationMenuViewport,
} from "@ui-sdk/react/navigation-menu";
import { ChevronDownIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button";
import type { KitProps } from "./types";

export { NavigationMenuItem } from "@ui-sdk/react/navigation-menu";

/** The menu with its viewport: it follows the open panel's size and grows out of the trigger. */
export function NavigationMenu({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof NavigationMenuPrimitive>>) {
  return (
    <NavigationMenuPrimitive className={cn("relative", className)} {...props}>
      {children}
      <NavigationMenuViewport
        sideOffset={8}
        collisionPadding={16}
        className="h-(--viewport-height) w-(--viewport-width) origin-(--transform-origin) overflow-hidden rounded-xl border bg-popover p-0 text-popover-foreground shadow-lg outline-none transition-[width,height,left,top,opacity,scale] duration-250 ease-snappy [--panel-height:var(--available-height)] data-ending-style:scale-95 data-starting-style:scale-95 data-ending-style:opacity-0 data-starting-style:opacity-0"
      />
    </NavigationMenuPrimitive>
  );
}

export function NavigationMenuList({
  className,
  ...props
}: KitProps<ComponentProps<typeof NavigationMenuListPrimitive>>) {
  return (
    <NavigationMenuListPrimitive
      className={cn(
        "flex items-center gap-1 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-stretch",
        className,
      )}
      {...props}
    />
  );
}

/** A ghost button with a chevron that turns while its panel is open. */
export function NavigationMenuTrigger({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof NavigationMenuTriggerPrimitive>>) {
  return (
    <NavigationMenuTriggerPrimitive
      className={cn(
        buttonStyles({ variant: "ghost" }),
        "gap-1 px-[calc(var(--control-px)_*_0.75)] data-open:bg-accent",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        className="text-muted-foreground transition-transform duration-250 ease-snappy group-data-open/button:rotate-180"
      />
    </NavigationMenuTriggerPrimitive>
  );
}

/** Sits at the viewport's corner and slides in from the side of the trigger that took over. */
export function NavigationMenuContent({
  className,
  ...props
}: KitProps<ComponentProps<typeof NavigationMenuContentPrimitive>>) {
  return (
    <NavigationMenuContentPrimitive
      className={cn(
        "absolute start-0 top-0 max-h-(--panel-height) w-max max-w-[calc(100vw_-_2rem)] overflow-y-auto p-2 transition-[opacity,translate] duration-250 ease-snappy data-ending-style:opacity-0 data-starting-style:opacity-0 data-[motion=from-end]:data-starting-style:translate-x-12 data-[motion=from-start]:data-starting-style:-translate-x-12 data-[motion=to-end]:data-ending-style:translate-x-12 data-[motion=to-start]:data-ending-style:-translate-x-12",
        className,
      )}
      {...props}
    />
  );
}

/** A panel link: put a title and a line of description inside. */
export function NavigationMenuLink({
  className,
  ...props
}: KitProps<ComponentProps<typeof NavigationMenuLinkPrimitive>>) {
  return (
    <NavigationMenuLinkPrimitive
      className={cn(
        "flex flex-col gap-1 rounded-lg p-[calc(var(--surface-p)_*_0.75)] text-(length:--control-text) transition-colors duration-150 hover:bg-accent focus-visible:bg-accent data-current:text-brand",
        className,
      )}
      {...props}
    />
  );
}
