import { Field, FieldDescription, FieldError, FieldLabel, Input } from "@/components/kit/input";

export function InputDemo() {
  return (
    <form className="flex w-full max-w-72 flex-col gap-4">
      <Field name="email">
        <FieldLabel>Email</FieldLabel>
        <Input type="email" autoComplete="email" placeholder="you@company.com" required />
        <FieldDescription>We'll send the receipt here.</FieldDescription>
        <FieldError />
      </Field>
    </form>
  );
}
