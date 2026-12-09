import { Label as LabelPrimitive } from "@ui-sdk/react/label";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

/** Names any control, by htmlFor or by wrapping it, and a press on it reaches the control. */
export function Label({ className, ...props }: KitProps<ComponentProps<typeof LabelPrimitive>>) {
  return (
    <LabelPrimitive
      className={cn(
        "inline-flex items-center gap-2 font-medium text-sm leading-none has-data-disabled:cursor-not-allowed has-data-disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}
