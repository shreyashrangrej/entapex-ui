import {
  AutocompleteClear,
  AutocompleteContent as AutocompleteContentPrimitive,
  AutocompleteEmpty as AutocompleteEmptyPrimitive,
  AutocompleteGroupLabel as AutocompleteGroupLabelPrimitive,
  AutocompleteInput as AutocompleteInputPrimitive,
  AutocompleteItem as AutocompleteItemPrimitive,
  AutocompleteItemText,
} from "@ui-sdk/react/autocomplete";
import { XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { inputButton, listContent, listEmpty, listGroupLabel, listItem } from "./combobox";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

export {
  Autocomplete,
  AutocompleteGroup,
  AutocompleteItemText,
  AutocompleteList,
} from "@ui-sdk/react/autocomplete";

/** Looks like an input, with a clear button while it holds text. */
export function AutocompleteInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof AutocompleteInputPrimitive>>) {
  return (
    <div className="relative w-full">
      <AutocompleteInputPrimitive className={cn(fieldControl, "pe-9", className)} {...props} />
      <AutocompleteClear
        aria-label="Clear"
        className={cn(inputButton, "absolute inset-y-0 end-1 my-auto")}
      >
        <XIcon aria-hidden="true" />
      </AutocompleteClear>
    </div>
  );
}

export function AutocompleteContent({
  className,
  sideOffset = 6,
  ...props
}: KitProps<ComponentProps<typeof AutocompleteContentPrimitive>>) {
  return (
    <AutocompleteContentPrimitive
      sideOffset={sideOffset}
      className={cn(listContent, className)}
      {...props}
    />
  );
}

/** Shows its value with the typed text marked, unless you pass children. */
export function AutocompleteItem({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof AutocompleteItemPrimitive>>) {
  return (
    <AutocompleteItemPrimitive className={cn(listItem, className)} {...props}>
      {children ?? <AutocompleteItemText className="truncate" />}
    </AutocompleteItemPrimitive>
  );
}

export function AutocompleteEmpty({
  className,
  ...props
}: KitProps<ComponentProps<typeof AutocompleteEmptyPrimitive>>) {
  return <AutocompleteEmptyPrimitive className={cn(listEmpty, className)} {...props} />;
}

export function AutocompleteGroupLabel({
  className,
  ...props
}: KitProps<ComponentProps<typeof AutocompleteGroupLabelPrimitive>>) {
  return <AutocompleteGroupLabelPrimitive className={cn(listGroupLabel, className)} {...props} />;
}
