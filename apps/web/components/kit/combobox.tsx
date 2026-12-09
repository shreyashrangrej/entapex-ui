import {
  ComboboxClear,
  ComboboxContent as ComboboxContentPrimitive,
  ComboboxEmpty as ComboboxEmptyPrimitive,
  ComboboxGroupLabel as ComboboxGroupLabelPrimitive,
  ComboboxInput as ComboboxInputPrimitive,
  ComboboxItemIndicator,
  ComboboxItem as ComboboxItemPrimitive,
  ComboboxItemText,
  ComboboxSeparator as ComboboxSeparatorPrimitive,
  ComboboxTrigger,
} from "@ui-sdk/react/combobox";
import { CheckIcon, ChevronsUpDownIcon, XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { buttonStyles } from "./button";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

export { Combobox, ComboboxGroup, ComboboxItemText, ComboboxList } from "@ui-sdk/react/combobox";

/** A small icon button that sits inside a field. Shared with Autocomplete and Date Picker. */
export const inputButton = cn(
  buttonStyles({ variant: "ghost", size: "icon" }),
  "size-[calc(var(--control-h)_-_0.5rem)] rounded-md text-muted-foreground hover:text-foreground",
);

/** List popups keep the browser's popover box, so border, padding and background are set here. Shared with Autocomplete. */
export const listContent =
  "max-h-[min(var(--available-height),20rem)] min-w-(--anchor-width) origin-(--transform-origin) overflow-y-auto rounded-xl border bg-popover p-1 text-popover-foreground shadow-lg outline-none transition-[opacity,scale] duration-150 ease-snappy data-ending-style:scale-95 data-starting-style:scale-95 data-ending-style:opacity-0 data-starting-style:opacity-0";

/** The typed text is marked in brand colour. Shared with Autocomplete. */
export const listItem =
  "flex min-h-(--item-h) cursor-default select-none items-center gap-2 rounded-md px-2 text-(length:--control-text) outline-none transition-colors duration-100 data-disabled:opacity-50 data-highlighted:bg-accent [&_mark]:bg-transparent [&_mark]:font-semibold [&_mark]:text-brand";

export const listEmpty = "px-2 py-6 text-center text-muted-foreground text-sm empty:p-0";

export const listGroupLabel = "px-2 pt-2 pb-1 font-medium text-faint text-xs";

/** Looks like an input, with a clear button and a chevron that opens the list. */
export function ComboboxInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof ComboboxInputPrimitive>>) {
  return (
    <div className="relative w-full">
      <ComboboxInputPrimitive className={cn(fieldControl, "pe-16", className)} {...props} />
      <div className="absolute inset-y-0 end-1 flex items-center">
        <ComboboxClear aria-label="Clear" className={inputButton}>
          <XIcon aria-hidden="true" />
        </ComboboxClear>
        <ComboboxTrigger aria-label="Show options" className={inputButton}>
          <ChevronsUpDownIcon aria-hidden="true" />
        </ComboboxTrigger>
      </div>
    </div>
  );
}

export function ComboboxContent({
  className,
  sideOffset = 6,
  ...props
}: KitProps<ComponentProps<typeof ComboboxContentPrimitive>>) {
  return (
    <ComboboxContentPrimitive
      sideOffset={sideOffset}
      className={cn(listContent, className)}
      {...props}
    />
  );
}

/** Shows its label with the typed text marked, unless you pass children. */
export function ComboboxItem({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof ComboboxItemPrimitive>>) {
  return (
    <ComboboxItemPrimitive className={cn(listItem, "pe-8", className)} {...props}>
      {children ?? <ComboboxItemText className="truncate" />}
      <ComboboxItemIndicator className="-me-6 ms-auto text-brand">
        <CheckIcon aria-hidden="true" className="size-4" />
      </ComboboxItemIndicator>
    </ComboboxItemPrimitive>
  );
}

export function ComboboxEmpty({
  className,
  ...props
}: KitProps<ComponentProps<typeof ComboboxEmptyPrimitive>>) {
  return <ComboboxEmptyPrimitive className={cn(listEmpty, className)} {...props} />;
}

export function ComboboxGroupLabel({
  className,
  ...props
}: KitProps<ComponentProps<typeof ComboboxGroupLabelPrimitive>>) {
  return <ComboboxGroupLabelPrimitive className={cn(listGroupLabel, className)} {...props} />;
}

export function ComboboxSeparator({
  className,
  ...props
}: KitProps<ComponentProps<typeof ComboboxSeparatorPrimitive>>) {
  return (
    <ComboboxSeparatorPrimitive className={cn("-mx-1 my-1 h-px bg-border", className)} {...props} />
  );
}
