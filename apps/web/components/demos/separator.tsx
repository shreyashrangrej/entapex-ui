import { Fragment } from "react";
import { Separator } from "@/components/kit/separator";

const stats = [
  { value: "24", label: "Projects" },
  { value: "1,280", label: "Followers" },
  { value: "312", label: "Following" },
];

export function SeparatorDemo() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4 rounded-xl border bg-card p-(--surface-p) text-sm shadow-xs">
      <div className="flex flex-col gap-0.5">
        <span className="font-medium">Inès Moreau</span>
        <span className="text-muted-foreground">Design lead, Payments</span>
      </div>
      <Separator />
      <p className="text-muted-foreground">
        Designs the billing and onboarding flows, and reviews every new pricing page.
      </p>
      <div className="flex justify-between gap-3">
        {stats.map((stat, index) => (
          <Fragment key={stat.label}>
            {index > 0 && <Separator orientation="vertical" />}
            <div className="flex flex-1 flex-col items-center">
              <span className="font-semibold tabular-nums">{stat.value}</span>
              <span className="text-muted-foreground text-xs">{stat.label}</span>
            </div>
          </Fragment>
        ))}
      </div>
    </div>
  );
}
