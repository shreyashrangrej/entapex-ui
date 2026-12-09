import {
  MeterIndicator,
  MeterLabel,
  Meter as MeterPrimitive,
  MeterTrack,
  MeterValue,
} from "@ui-sdk/react/meter";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";
import type { KitProps } from "./types";

type MeterProps = KitProps<ComponentProps<typeof MeterPrimitive>> & { label?: string };

/** A labelled reading in a known range. The fill eases to each new value. */
export function Meter({ className, label, ...props }: MeterProps) {
  return (
    <MeterPrimitive className={cn("grid w-full grid-cols-[1fr_auto] gap-2", className)} {...props}>
      {label && <MeterLabel className="font-medium text-sm">{label}</MeterLabel>}
      <MeterValue className="col-start-2 text-muted-foreground text-sm tabular-nums" />
      <MeterTrack className="col-span-2 h-2 overflow-hidden rounded-full bg-faint/20">
        <MeterIndicator className="h-full rounded-full bg-brand transition-[width] duration-300 ease-snappy" />
      </MeterTrack>
    </MeterPrimitive>
  );
}
