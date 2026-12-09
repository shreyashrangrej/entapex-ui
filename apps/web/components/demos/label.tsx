import { Checkbox } from "@/components/kit/checkbox";
import { Label } from "@/components/kit/label";
import { Radio, RadioGroup } from "@/components/kit/radio-group";
import { Switch } from "@/components/kit/switch";

const frequencies = [
  { value: "daily", label: "Daily" },
  { value: "weekly", label: "Weekly" },
  { value: "monthly", label: "Monthly" },
];

export function LabelDemo() {
  return (
    <div className="flex w-full max-w-80 flex-col gap-5">
      <div className="flex items-center justify-between gap-4">
        <Label htmlFor="digest">Email me a summary</Label>
        <Switch id="digest" defaultChecked />
      </div>
      <div className="flex flex-col gap-3">
        <Label htmlFor="digest-frequency">How often</Label>
        <RadioGroup id="digest-frequency" defaultValue="weekly" className="flex-row gap-4">
          {frequencies.map((frequency) => (
            <Label key={frequency.value} className="font-normal">
              <Radio value={frequency.value} />
              {frequency.label}
            </Label>
          ))}
        </RadioGroup>
      </div>
      <Label className="font-normal">
        <Checkbox />
        Include projects I only follow
      </Label>
    </div>
  );
}
