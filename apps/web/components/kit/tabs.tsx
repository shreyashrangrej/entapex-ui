import {
  TabsIndicator,
  TabsList as TabsListPrimitive,
  TabsPanel as TabsPanelPrimitive,
  Tabs as TabsPrimitive,
  TabsTab as TabsTabPrimitive,
} from "@ui-sdk/react/tabs";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

/** A grid: the list sits in row 1 and every panel shares row 2, so panels cross-fade in place. */
export function Tabs({ className, ...props }: KitProps<ComponentProps<typeof TabsPrimitive>>) {
  return <TabsPrimitive className={cn("grid w-full gap-4", className)} {...props} />;
}

export function TabsList({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof TabsListPrimitive>>) {
  return (
    <TabsListPrimitive
      className={cn(
        "relative row-start-1 inline-flex w-fit items-center gap-1 justify-self-start rounded-xl bg-muted p-1",
        className,
      )}
      {...props}
    >
      {children}
      {/* A pill that glides to the selected tab; no glide on first placement. */}
      <TabsIndicator className="absolute top-(--active-tab-top) left-(--active-tab-left) h-(--active-tab-height) w-(--active-tab-width) rounded-lg bg-background shadow-sm ring-1 ring-border transition-[left,width] duration-250 ease-snappy not-data-visible:opacity-0 data-[activation-direction=none]:transition-none" />
    </TabsListPrimitive>
  );
}

export function TabsTab({
  className,
  ...props
}: KitProps<ComponentProps<typeof TabsTabPrimitive>>) {
  return (
    <TabsTabPrimitive
      className={cn(
        "relative z-10 inline-flex h-[calc(var(--control-h)_-_0.5rem)] items-center rounded-lg px-[calc(var(--control-px)_*_0.75)] font-(family-name:--control-font) font-medium text-(length:--control-text) text-muted-foreground transition-colors duration-200 hover:text-foreground data-disabled:opacity-50 data-selected:text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export function TabsPanel({
  className,
  ...props
}: KitProps<ComponentProps<typeof TabsPanelPrimitive>>) {
  return (
    <TabsPanelPrimitive
      className={cn(
        "col-start-1 row-start-2 outline-none transition-[opacity,translate] duration-200 ease-snappy data-ending-style:opacity-0 data-starting-style:opacity-0 data-[activation-direction=left]:data-ending-style:translate-x-4 data-[activation-direction=left]:data-starting-style:-translate-x-4 data-[activation-direction=right]:data-ending-style:-translate-x-4 data-[activation-direction=right]:data-starting-style:translate-x-4",
        className,
      )}
      {...props}
    />
  );
}
