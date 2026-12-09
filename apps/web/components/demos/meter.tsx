import { Meter } from "@/components/kit/meter";

export function MeterDemo() {
  return (
    <div className="flex w-full max-w-72 flex-col gap-6">
      <Meter label="Storage" value={96} max={128} format={{ style: "unit", unit: "gigabyte" }} />
      <Meter
        label="Monthly budget"
        value={1840}
        max={2500}
        format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
      />
      <Meter label="Bandwidth" value={72} />
    </div>
  );
}
