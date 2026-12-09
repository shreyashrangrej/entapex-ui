import { DateInput } from "@/components/kit/date-input";
import { Field, FieldDescription, FieldLabel } from "@/components/kit/input";

export function DateInputDemo() {
  return (
    <Field className="max-w-64">
      <FieldLabel>Date of birth</FieldLabel>
      <DateInput name="birthday" min="1900-01-01" max="2026-01-01" />
      <FieldDescription>We send a card on the day.</FieldDescription>
    </Field>
  );
}
