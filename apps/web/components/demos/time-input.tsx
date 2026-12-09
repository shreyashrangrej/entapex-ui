import { Field, FieldLabel } from "@/components/kit/input";
import { TimeInput } from "@/components/kit/time-input";

export function TimeInputDemo() {
  return (
    <fieldset className="flex flex-wrap gap-4">
      <legend className="mb-3 font-medium text-sm">Support hours</legend>
      <Field className="w-auto">
        <FieldLabel>Opens</FieldLabel>
        <TimeInput name="opens" defaultValue="09:00" />
      </Field>
      <Field className="w-auto">
        <FieldLabel>Closes</FieldLabel>
        <TimeInput name="closes" defaultValue="17:30" />
      </Field>
    </fieldset>
  );
}
