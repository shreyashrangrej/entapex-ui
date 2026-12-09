import {
  FieldDescription as FieldDescriptionPrimitive,
  FieldError as FieldErrorPrimitive,
  FieldLabel as FieldLabelPrimitive,
  Field as FieldPrimitive,
} from "@ui-sdk/react/field";
import { Input as InputPrimitive } from "@ui-sdk/react/input";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

/** Shared by Input, Textarea and the Select trigger, so every field lines up. */
export const fieldControl =
  "h-(--control-h) w-full min-w-0 rounded-lg border border-input bg-background px-[calc(var(--control-px)_*_0.75)] text-(length:--control-text) shadow-xs outline-none transition-[border-color,box-shadow] duration-150 ease-snappy placeholder:text-faint hover:border-faint/60 focus-visible:border-brand focus-visible:ring-4 focus-visible:ring-brand/15 data-disabled:cursor-not-allowed data-disabled:opacity-50 data-invalid:border-destructive data-invalid:ring-destructive/15";

export function Input({ className, ...props }: KitProps<ComponentProps<typeof InputPrimitive>>) {
  return <InputPrimitive className={cn(fieldControl, className)} {...props} />;
}

/** Wires a label, a description and an error to the control inside it. */
export function Field({ className, ...props }: KitProps<ComponentProps<typeof FieldPrimitive>>) {
  return <FieldPrimitive className={cn("flex w-full flex-col gap-1.5", className)} {...props} />;
}

export function FieldLabel({
  className,
  ...props
}: KitProps<ComponentProps<typeof FieldLabelPrimitive>>) {
  return (
    <FieldLabelPrimitive
      className={cn("font-medium text-sm data-disabled:opacity-50", className)}
      {...props}
    />
  );
}

export function FieldDescription({
  className,
  ...props
}: KitProps<ComponentProps<typeof FieldDescriptionPrimitive>>) {
  return (
    <FieldDescriptionPrimitive
      className={cn("text-muted-foreground text-xs", className)}
      {...props}
    />
  );
}

/** Slides in under the control once the field is invalid. */
export function FieldError({
  className,
  ...props
}: KitProps<ComponentProps<typeof FieldErrorPrimitive>>) {
  return (
    <FieldErrorPrimitive
      className={cn(
        "fade-in slide-in-from-top-1 animate-in text-destructive text-xs duration-200 ease-snappy",
        className,
      )}
      {...props}
    />
  );
}
