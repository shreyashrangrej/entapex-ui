import {
  RadioGroup as RadioGroupPrimitive,
  RadioIndicator,
  Radio as RadioPrimitive,
} from "@ui-sdk/react/radio";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export function RadioGroup({
  className,
  ...props
}: KitProps<ComponentProps<typeof RadioGroupPrimitive>>) {
  return <RadioGroupPrimitive className={cn("flex flex-col gap-3", className)} {...props} />;
}

/** The dot scales in from the centre with a little spring. */
export function Radio({ className, ...props }: KitProps<ComponentProps<typeof RadioPrimitive>>) {
  return (
    <RadioPrimitive
      className={cn(
        "inline-flex size-(--check-size) shrink-0 items-center justify-center rounded-full border border-faint bg-background shadow-xs transition-[border-color,background-color,scale] duration-150 ease-snappy active:scale-90 data-checked:border-brand data-checked:bg-brand data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <RadioIndicator className="size-2 rounded-full bg-brand-foreground transition-[scale,opacity] duration-200 ease-spring data-ending-style:scale-0 data-starting-style:scale-0 data-ending-style:opacity-0 data-starting-style:opacity-0" />
    </RadioPrimitive>
  );
}
