import {
  SelectContent as SelectContentPrimitive,
  SelectItemIndicator,
  SelectItem as SelectItemPrimitive,
  SelectItemText,
  SelectTrigger as SelectTriggerPrimitive,
  SelectValue,
} from "@ui-sdk/react/select";
import { CheckIcon, ChevronsUpDownIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

export { Select, SelectGroup, SelectGroupLabel, SelectLabel } from "@ui-sdk/react/select";

/** Looks like an input; shows the chosen item's label. */
export function SelectTrigger({
  className,
  ...props
}: KitProps<ComponentProps<typeof SelectTriggerPrimitive>>) {
  return (
    <SelectTriggerPrimitive
      className={cn(
        fieldControl,
        "flex h-9 items-center justify-between gap-2 text-left",
        className,
      )}
      {...props}
    >
      <SelectValue className="truncate data-placeholder:text-faint" />
      <ChevronsUpDownIcon aria-hidden="true" className="size-4 shrink-0 text-muted-foreground" />
    </SelectTriggerPrimitive>
  );
}

/** Select lists keep the browser's popover box, so border, padding and background are set here. */
export function SelectContent({
  className,
  sideOffset = 6,
  ...props
}: KitProps<ComponentProps<typeof SelectContentPrimitive>>) {
  return (
    <SelectContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "max-h-(--available-height) min-w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg outline-none transition-[opacity,scale] duration-150 ease-snappy data-ending-style:scale-95 data-starting-style:scale-95 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    />
  );
}

export function SelectItem({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof SelectItemPrimitive>>) {
  return (
    <SelectItemPrimitive
      className={cn(
        "flex cursor-default select-none items-center gap-2 rounded-md py-1.5 pr-8 pl-2 text-sm outline-none transition-colors duration-100 data-disabled:opacity-50 data-highlighted:bg-accent",
        className,
      )}
      {...props}
    >
      <SelectItemText>{children}</SelectItemText>
      <SelectItemIndicator className="-mr-6 ml-auto text-brand">
        <CheckIcon aria-hidden="true" className="size-4" />
      </SelectItemIndicator>
    </SelectItemPrimitive>
  );
}
