import { Radio, RadioGroup } from "@/components/kit/radio-group";

const plans = [
  { value: "hobby", name: "Hobby", detail: "1 project, community support", price: "Free" },
  { value: "pro", name: "Pro", detail: "Unlimited projects, email support", price: "$20/mo" },
  { value: "team", name: "Team", detail: "SSO, roles and audit logs", price: "$60/mo" },
];

export function RadioGroupDemo() {
  return (
    <RadioGroup aria-label="Plan" defaultValue="pro" className="w-full max-w-80 gap-2">
      {plans.map((plan) => (
        <label
          key={plan.value}
          className="flex cursor-pointer items-center gap-3 rounded-xl border bg-card p-3 transition-colors duration-200 hover:bg-accent has-data-checked:border-brand has-data-checked:bg-brand-soft/40"
        >
          <Radio value={plan.value} />
          <span className="flex flex-1 flex-col">
            <span className="font-medium text-sm">{plan.name}</span>
            <span className="text-muted-foreground text-xs">{plan.detail}</span>
          </span>
          <span className="font-medium text-sm tabular-nums">{plan.price}</span>
        </label>
      ))}
    </RadioGroup>
  );
}
