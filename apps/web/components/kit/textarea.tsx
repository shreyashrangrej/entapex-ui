import { Textarea as TextareaPrimitive } from "@ui-sdk/react/textarea";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import { fieldControl } from "./input";
import type { KitProps } from "./types";

export function Textarea({
  className,
  ...props
}: KitProps<ComponentProps<typeof TextareaPrimitive>>) {
  return (
    <TextareaPrimitive
      className={cn(
        fieldControl,
        "field-sizing-content h-auto min-h-20 resize-none py-2",
        className,
      )}
      {...props}
    />
  );
}
