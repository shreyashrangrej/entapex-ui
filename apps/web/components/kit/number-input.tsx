import {
  NumberInputControl as NumberInputControlPrimitive,
  NumberInputDecrement as NumberInputDecrementPrimitive,
  NumberInputGroup as NumberInputGroupPrimitive,
  NumberInputIncrement as NumberInputIncrementPrimitive,
  NumberInput as NumberInputPrimitive,
  NumberInputScrubAreaCursor as NumberInputScrubAreaCursorPrimitive,
  NumberInputScrubArea as NumberInputScrubAreaPrimitive,
} from "@ui-sdk/react/number-input";
import { MinusIcon, PlusIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

export function NumberInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof NumberInputPrimitive>>) {
  return (
    <NumberInputPrimitive
      className={cn("flex w-full flex-col gap-1.5 data-disabled:opacity-50", className)}
      {...props}
    />
  );
}

/** Drag it sideways to change the value. Usually holds the field's label. */
export function NumberInputScrubArea({
  className,
  ...props
}: KitProps<ComponentProps<typeof NumberInputScrubAreaPrimitive>>) {
  return (
    <NumberInputScrubAreaPrimitive
      className={cn(
        "inline-flex w-fit cursor-ew-resize touch-none select-none items-center gap-1.5 data-[orientation=vertical]:cursor-ns-resize data-disabled:cursor-not-allowed data-readonly:cursor-default",
        className,
      )}
      {...props}
    />
  );
}

/** Drawn in place of the pointer while a scrub has it locked; centred on the pointer. */
export function NumberInputScrubAreaCursor({
  className,
  ...props
}: KitProps<ComponentProps<typeof NumberInputScrubAreaCursorPrimitive>>) {
  return (
    <NumberInputScrubAreaCursorPrimitive
      className={cn(
        "pointer-events-none fixed top-0 left-0 z-50 text-foreground drop-shadow-sm [&_svg]:-mt-2 [&_svg]:-ml-2 [&_svg]:size-4",
        className,
      )}
      {...props}
    />
  );
}

/** The field's box: the input between its step buttons. */
export function NumberInputGroup({
  className,
  ...props
}: KitProps<ComponentProps<typeof NumberInputGroupPrimitive>>) {
  return (
    <NumberInputGroupPrimitive
      className={cn(
        fieldControl,
        "flex items-stretch overflow-hidden px-0 focus-within:border-brand focus-within:ring-4 focus-within:ring-brand/15 in-data-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export function NumberInputControl({
  className,
  ...props
}: KitProps<ComponentProps<typeof NumberInputControlPrimitive>>) {
  return (
    <NumberInputControlPrimitive
      className={cn(
        "min-w-0 flex-1 bg-transparent px-2 text-center tabular-nums outline-none placeholder:text-faint disabled:cursor-not-allowed",
        className,
      )}
      {...props}
    />
  );
}

const stepButton =
  "flex aspect-square shrink-0 items-center justify-center text-muted-foreground transition-[background-color,color] duration-150 ease-snappy hover:bg-accent hover:text-foreground active:[&_svg]:scale-75 data-disabled:pointer-events-none data-disabled:opacity-40 [&_svg]:size-4 [&_svg]:transition-[scale] [&_svg]:duration-150 [&_svg]:ease-spring";

/** Out of the Tab order: the input's arrow keys do the same. Holding it repeats. */
export function NumberInputDecrement({
  className,
  children,
  "aria-label": label = "Decrease",
  ...props
}: KitProps<ComponentProps<typeof NumberInputDecrementPrimitive>>) {
  return (
    <NumberInputDecrementPrimitive
      aria-label={label}
      className={cn(stepButton, "border-e", className)}
      {...props}
    >
      {children ?? <MinusIcon aria-hidden="true" />}
    </NumberInputDecrementPrimitive>
  );
}

export function NumberInputIncrement({
  className,
  children,
  "aria-label": label = "Increase",
  ...props
}: KitProps<ComponentProps<typeof NumberInputIncrementPrimitive>>) {
  return (
    <NumberInputIncrementPrimitive
      aria-label={label}
      className={cn(stepButton, "border-s", className)}
      {...props}
    >
      {children ?? <PlusIcon aria-hidden="true" />}
    </NumberInputIncrementPrimitive>
  );
}
