import {
  DatePickerClear,
  DatePickerContent as DatePickerContentPrimitive,
  DatePickerHint as DatePickerHintPrimitive,
  DatePickerInput as DatePickerInputPrimitive,
  DatePickerTrigger,
} from "@ui-sdk/react/date-picker";
import { CalendarIcon, XIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { CalendarGrid, CalendarHeader } from "./calendar";
import { inputButton } from "./combobox";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

export { DatePicker } from "@ui-sdk/react/date-picker";

/** Looks like an input, with a clear button and a calendar button inside it. */
export function DatePickerInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof DatePickerInputPrimitive>>) {
  return (
    <div className="relative w-full">
      <DatePickerInputPrimitive className={cn(fieldControl, "pe-16", className)} {...props} />
      <div className="absolute inset-y-0 end-1 flex items-center">
        <DatePickerClear aria-label="Clear date" className={cn(inputButton, "data-empty:hidden")}>
          <XIcon aria-hidden="true" />
        </DatePickerClear>
        <DatePickerTrigger className={inputButton}>
          <CalendarIcon aria-hidden="true" />
        </DatePickerTrigger>
      </div>
    </div>
  );
}

/** The popup keeps the browser's popover box, so it is styled here. Shows a month unless you pass children. */
export function DatePickerContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: KitProps<ComponentProps<typeof DatePickerContentPrimitive>>) {
  return (
    <DatePickerContentPrimitive
      sideOffset={sideOffset}
      className={cn(
        "flex origin-(--transform-origin) flex-col gap-3 rounded-xl border bg-popover p-(--surface-p) text-popover-foreground shadow-lg outline-none transition-[opacity,scale] duration-150 ease-snappy data-ending-style:scale-95 data-starting-style:scale-95 data-ending-style:opacity-0 data-starting-style:opacity-0",
        className,
      )}
      {...props}
    >
      {children ?? (
        <>
          <CalendarHeader />
          <CalendarGrid />
        </>
      )}
    </DatePickerContentPrimitive>
  );
}

/** The format to type in, like MM/DD/YYYY. */
export function DatePickerHint({
  className,
  ...props
}: KitProps<ComponentProps<typeof DatePickerHintPrimitive>>) {
  return (
    <DatePickerHintPrimitive
      className={cn("text-muted-foreground text-xs", className)}
      {...props}
    />
  );
}
