import {
  DatePicker,
  DatePickerContent,
  DatePickerHint,
  DatePickerInput,
} from "@/components/kit/date-picker";
import { Field, FieldLabel } from "@/components/kit/input";

export function DatePickerDemo() {
  return (
    <Field className="max-w-64">
      <FieldLabel>Invoice due</FieldLabel>
      <DatePicker defaultValue="2026-12-31" unavailable={{ weekday: [0, 6] }}>
        <DatePickerInput />
        <DatePickerHint />
        <DatePickerContent />
      </DatePicker>
    </Field>
  );
}
