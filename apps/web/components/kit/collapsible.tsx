import {
  CollapsiblePanel as CollapsiblePanelPrimitive,
  Collapsible as CollapsiblePrimitive,
  CollapsibleTrigger as CollapsibleTriggerPrimitive,
} from "@ui-sdk/react/collapsible";
import { ChevronDownIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export function Collapsible({
  className,
  ...props
}: KitProps<ComponentProps<typeof CollapsiblePrimitive>>) {
  return (
    <CollapsiblePrimitive
      className={cn("w-full rounded-xl border bg-card shadow-xs", className)}
      {...props}
    />
  );
}

/** The whole header row is the button, with a chevron that turns as the panel opens. */
export function CollapsibleTrigger({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof CollapsibleTriggerPrimitive>>) {
  return (
    <CollapsibleTriggerPrimitive
      className={cn(
        "group flex w-full items-center justify-between gap-4 rounded-xl p-(--surface-p) text-left font-medium text-(length:--control-text) transition-colors hover:text-brand data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children}
      <ChevronDownIcon
        aria-hidden="true"
        className="size-4 shrink-0 text-muted-foreground transition-transform duration-250 ease-snappy group-data-open:rotate-180"
      />
    </CollapsibleTriggerPrimitive>
  );
}

export function CollapsiblePanel({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof CollapsiblePanelPrimitive>>) {
  return (
    <CollapsiblePanelPrimitive
      className="h-(--collapsible-panel-height) overflow-hidden transition-[height,opacity] duration-250 ease-snappy data-ending-style:h-0 data-starting-style:h-0 data-ending-style:opacity-0 data-starting-style:opacity-0"
      {...props}
    >
      <div className={cn("px-(--surface-p) pb-(--surface-p) text-sm", className)}>{children}</div>
    </CollapsiblePanelPrimitive>
  );
}
