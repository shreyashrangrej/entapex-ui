import { Field, FieldDescription, FieldLabel } from "@/components/kit/input";
import { Textarea } from "@/components/kit/textarea";

export function TextareaDemo() {
  return (
    <Field name="feedback" className="max-w-80">
      <FieldLabel>Feedback</FieldLabel>
      <Textarea placeholder="What should we build next?" maxLength={280} />
      <FieldDescription>Grows with your text, up to 280 characters.</FieldDescription>
    </Field>
  );
}
