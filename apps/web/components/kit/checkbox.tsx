import { CheckboxIndicator, Checkbox as CheckboxPrimitive } from "@ui-sdk/react/checkbox";
import { CheckIcon, MinusIcon } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export function Checkbox({
  className,
  ...props
}: KitProps<ComponentProps<typeof CheckboxPrimitive>>) {
  return (
    <CheckboxPrimitive
      className={cn(
        "group inline-flex size-(--check-size) shrink-0 items-center justify-center rounded-[calc(var(--radius)_*_0.4)] border border-faint bg-background shadow-xs transition-[background-color,border-color,scale] duration-150 ease-snappy active:scale-90 data-checked:border-brand data-indeterminate:border-brand data-checked:bg-brand data-indeterminate:bg-brand data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      <CheckboxIndicator className="text-brand-foreground transition-[scale,opacity] duration-200 ease-spring data-ending-style:scale-50 data-starting-style:scale-50 data-ending-style:opacity-0 data-starting-style:opacity-0">
        <CheckIcon
          aria-hidden="true"
          strokeWidth={3}
          className="size-3.5 group-data-indeterminate:hidden"
        />
        <MinusIcon
          aria-hidden="true"
          strokeWidth={3}
          className="hidden size-3.5 group-data-indeterminate:block"
        />
      </CheckboxIndicator>
    </CheckboxPrimitive>
  );
}
