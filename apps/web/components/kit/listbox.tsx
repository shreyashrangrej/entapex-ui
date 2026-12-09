import {
  ListboxGroupLabel as ListboxGroupLabelPrimitive,
  ListboxItemIndicator,
  ListboxItem as ListboxItemPrimitive,
  Listbox as ListboxPrimitive,
  type ListboxProps,
  ListboxSeparator as ListboxSeparatorPrimitive,
} from "@ui-sdk/react/listbox";
import { CheckIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export { ListboxGroup, ListboxItemIcon } from "@ui-sdk/react/listbox";

/** An always-visible list on a card. Values are strings; `multiple` makes the value a list. */
export function Listbox({
  className,
  ...props
}: KitProps<ListboxProps<string, boolean | undefined>>) {
  return (
    <ListboxPrimitive<string, boolean | undefined>
      className={cn(
        "flex max-h-72 w-full flex-col gap-px overflow-y-auto rounded-xl border bg-card p-1 text-card-foreground shadow-xs outline-none data-[orientation=horizontal]:flex-row data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

/** Selected items turn brand-soft and show a check that pops in. */
export function ListboxItem({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof ListboxItemPrimitive>>) {
  return (
    <ListboxItemPrimitive
      className={cn(
        "flex min-h-(--item-h) shrink-0 cursor-default select-none items-center gap-2 rounded-md px-2 text-(length:--control-text) outline-none transition-colors duration-100 focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-inset data-disabled:opacity-50 data-highlighted:bg-accent data-selected:bg-brand-soft/60 data-selected:text-brand-soft-foreground data-selected:data-highlighted:bg-brand-soft [&_svg]:size-4 [&_svg]:shrink-0",
        className,
      )}
      {...props}
    >
      {children}
      <ListboxItemIndicator className="fade-in zoom-in-50 ms-auto animate-in text-brand duration-200 ease-spring">
        <CheckIcon aria-hidden="true" />
      </ListboxItemIndicator>
    </ListboxItemPrimitive>
  );
}

export function ListboxGroupLabel({
  className,
  ...props
}: KitProps<ComponentProps<typeof ListboxGroupLabelPrimitive>>) {
  return (
    <ListboxGroupLabelPrimitive
      className={cn("px-2 pt-2 pb-1 font-medium text-muted-foreground text-xs", className)}
      {...props}
    />
  );
}

export function ListboxSeparator({
  className,
  ...props
}: KitProps<ComponentProps<typeof ListboxSeparatorPrimitive>>) {
  return (
    <ListboxSeparatorPrimitive className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
  );
}
