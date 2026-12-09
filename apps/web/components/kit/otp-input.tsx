import {
  OTPInputGroup as OTPInputGroupPrimitive,
  OTPInput as OTPInputPrimitive,
  OTPInputSeparator as OTPInputSeparatorPrimitive,
  OTPInputSlot as OTPInputSlotPrimitive,
} from "@ui-sdk/react/otp-input";
import { MinusIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

/** One real input sits over the slots; the slots only draw its characters. */
export function OTPInput({
  className,
  ...props
}: KitProps<ComponentProps<typeof OTPInputPrimitive>>) {
  return (
    <OTPInputPrimitive
      className={cn(
        "flex w-fit items-center gap-2 data-disabled:cursor-not-allowed data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

export function OTPInputGroup({
  className,
  ...props
}: KitProps<ComponentProps<typeof OTPInputGroupPrimitive>>) {
  return <OTPInputGroupPrimitive className={cn("flex items-center gap-2", className)} {...props} />;
}

/** The active slot takes the focus ring; an empty one blinks a caret. */
export function OTPInputSlot({
  className,
  ...props
}: KitProps<ComponentProps<typeof OTPInputSlotPrimitive>>) {
  return (
    <OTPInputSlotPrimitive
      className={cn(
        "relative flex h-[calc(var(--control-h)_+_0.5rem)] w-[calc(var(--control-h)_+_0.125rem)] items-center justify-center rounded-lg border border-input bg-background font-medium text-lg tabular-nums shadow-xs transition-[border-color,box-shadow,scale] duration-150 ease-snappy after:pointer-events-none after:absolute after:hidden after:h-[1.1em] after:w-px after:animate-caret-blink after:bg-foreground data-active:border-brand data-active:ring-4 data-active:ring-brand/15 data-fake-caret:after:block in-data-invalid:border-destructive in-data-invalid:data-active:ring-destructive/15",
        className,
      )}
      {...props}
    />
  );
}

export function OTPInputSeparator({
  className,
  children,
  ...props
}: KitProps<ComponentProps<typeof OTPInputSeparatorPrimitive>>) {
  return (
    <OTPInputSeparatorPrimitive className={cn("text-faint [&_svg]:size-4", className)} {...props}>
      {children ?? <MinusIcon aria-hidden="true" />}
    </OTPInputSeparatorPrimitive>
  );
}
