import { Field, FieldLabel } from "@/components/kit/input";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/kit/select";

const regions = [
  { value: "fra", label: "Frankfurt" },
  { value: "iad", label: "Washington, D.C." },
  { value: "sfo", label: "San Francisco" },
  { value: "sin", label: "Singapore" },
  { value: "syd", label: "Sydney" },
];

export function SelectDemo() {
  return (
    <Field className="w-64 max-w-full">
      <FieldLabel>Region</FieldLabel>
      <Select items={regions} placeholder="Choose a region" defaultValue="fra">
        <SelectTrigger />
        <SelectContent>
          {regions.map((region) => (
            <SelectItem key={region.value} value={region.value}>
              {region.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}
