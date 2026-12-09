import {
  ProgressIndicator,
  ProgressLabel,
  Progress as ProgressPrimitive,
  ProgressTrack,
  ProgressValue,
} from "@ui-sdk/react/progress";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

type ProgressProps = KitProps<ComponentProps<typeof ProgressPrimitive>> & { label?: string };

/** A labelled bar. The fill eases to each new value; with no value it sweeps. */
export function Progress({ className, label, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive
      className={cn("grid w-full grid-cols-[1fr_auto] gap-2", className)}
      {...props}
    >
      {label && <ProgressLabel className="font-medium text-sm">{label}</ProgressLabel>}
      <ProgressValue className="col-start-2 text-muted-foreground text-sm tabular-nums" />
      <ProgressTrack className="col-span-2 h-2 overflow-hidden rounded-full bg-faint/20">
        <ProgressIndicator className="h-full rounded-full bg-brand transition-[width] duration-300 ease-snappy data-complete:bg-success data-indeterminate:w-1/3 data-indeterminate:animate-[progress-sweep_1.2s_ease-in-out_infinite]" />
      </ProgressTrack>
    </ProgressPrimitive>
  );
}
