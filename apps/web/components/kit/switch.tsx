import { Switch as SwitchPrimitive, SwitchThumb } from "@ui-sdk/react/switch";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

export function Switch({ className, ...props }: KitProps<ComponentProps<typeof SwitchPrimitive>>) {
  return (
    <SwitchPrimitive
      className={cn(
        "group inline-flex h-6 w-11 shrink-0 items-center rounded-full bg-faint/45 p-0.5 transition-colors duration-200 ease-snappy data-checked:bg-brand data-disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {/* The thumb stretches while pressed and springs into place. */}
      <SwitchThumb className="block h-5 w-5 rounded-full bg-white shadow-sm transition-[translate,width] duration-200 ease-spring group-active:w-6 data-checked:translate-x-5 data-checked:group-active:translate-x-4" />
    </SwitchPrimitive>
  );
}
