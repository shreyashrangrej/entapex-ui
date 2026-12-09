import {
  TreeGroup as TreeGroupPrimitive,
  TreeItemIndicator as TreeItemIndicatorPrimitive,
  TreeItemLabel as TreeItemLabelPrimitive,
  TreeItem as TreeItemPrimitive,
} from "@ui-sdk/react/tree";
import { ChevronRightIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

/** Re-exported as is, so `mode` keeps typing the value. */
export { Tree } from "@ui-sdk/react/tree";

/** Focus stays on the item, so its label shows the ring. */
export function TreeItem({
  className,
  ...props
}: KitProps<ComponentProps<typeof TreeItemPrimitive>>) {
  return <TreeItemPrimitive className={cn("outline-none", className)} {...props} />;
}

/**
 * The row: indented by its depth, with leaves pushed past the indicator so names line up.
 * The selected row takes the brand tint.
 */
export function TreeItemLabel({
  className,
  ...props
}: KitProps<ComponentProps<typeof TreeItemLabelPrimitive>>) {
  return (
    <TreeItemLabelPrimitive
      className={cn(
        "flex min-h-(--item-h) cursor-default select-none items-center gap-1.5 rounded-md ps-[calc(var(--tree-level)_*_1rem_-_0.5rem)] pe-2 text-(length:--control-text) transition-colors duration-100 hover:bg-accent not-data-branch:ps-[calc(var(--tree-level)_*_1rem_+_0.875rem)] data-disabled:opacity-50 data-selected:bg-brand-soft data-selected:text-brand-soft-foreground [:focus-visible>&]:ring-2 [:focus-visible>&]:ring-brand/40 [:focus-visible>&]:ring-inset [&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:text-muted-foreground data-selected:[&_svg]:text-brand-soft-foreground",
        className,
      )}
      {...props}
    />
  );
}

/** A chevron that turns as the branch opens. */
export function TreeItemIndicator({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof TreeItemIndicatorPrimitive>>) {
  return (
    <TreeItemIndicatorPrimitive
      className={cn(
        "flex size-4 shrink-0 items-center justify-center transition-transform duration-200 ease-snappy data-expanded:rotate-90",
        className,
      )}
      {...props}
    >
      {children ?? <ChevronRightIcon aria-hidden="true" />}
    </TreeItemIndicatorPrimitive>
  );
}

/** Opens and closes from its measured height, like the Accordion panel. */
export function TreeGroup({
  className,
  ...props
}: KitProps<ComponentProps<typeof TreeGroupPrimitive>>) {
  return (
    <TreeGroupPrimitive
      className={cn(
        "h-(--tree-group-height) overflow-hidden transition-[height,opacity] duration-200 ease-snappy data-ending-style:h-0 data-starting-style:h-0 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}
