import {
  DrawerBackdrop,
  DrawerContent as DrawerContentPrimitive,
  DrawerDescription as DrawerDescriptionPrimitive,
  DrawerHandle,
  DrawerTitle as DrawerTitlePrimitive,
} from "@ui-sdk/react/drawer";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export { Drawer, DrawerClose, DrawerTrigger } from "@ui-sdk/react/drawer";

/**
 * A bottom sheet you can drag down to close. ui-sdk drives its position and the backdrop's
 * opacity with physics, so only the surface is styled here.
 */
export function DrawerContent({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof DrawerContentPrimitive>>) {
  return (
    <>
      <DrawerBackdrop className="fixed inset-0 z-50 bg-black/40" />
      <DrawerContentPrimitive
        className={cn(
          "flex max-h-[85dvh] w-full flex-col rounded-t-3xl border-t bg-popover text-popover-foreground shadow-2xl outline-none after:absolute after:inset-x-0 after:top-full after:h-screen after:bg-popover",
          className,
        )}
        {...props}
      >
        <DrawerHandle
          aria-label="Drag to close"
          className="mx-auto mt-3 h-1.5 w-12 shrink-0 cursor-grab rounded-full bg-faint/40 active:cursor-grabbing"
        />
        <div className="mx-auto flex w-full max-w-lg flex-col gap-4 overflow-y-auto p-[calc(var(--surface-p)_*_1.5)] pb-10">
          {children}
        </div>
      </DrawerContentPrimitive>
    </>
  );
}

export function DrawerTitle({
  className,
  ...props
}: KitProps<ComponentProps<typeof DrawerTitlePrimitive>>) {
  return (
    <DrawerTitlePrimitive
      className={cn("font-semibold text-lg tracking-tight", className)}
      {...props}
    />
  );
}

export function DrawerDescription({
  className,
  ...props
}: KitProps<ComponentProps<typeof DrawerDescriptionPrimitive>>) {
  return (
    <DrawerDescriptionPrimitive
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}
