import { Field, FieldDescription, FieldLabel } from "@/components/kit/input";
import {
  PasswordInput,
  PasswordInputControl,
  PasswordInputToggle,
} from "@/components/kit/password-input";

export function PasswordInputDemo() {
  return (
    <Field name="password" className="group max-w-72">
      <FieldLabel>Create a password</FieldLabel>
      <PasswordInput autoComplete="new-password" required>
        <PasswordInputControl placeholder="At least 12 characters" />
        <PasswordInputToggle />
      </PasswordInput>
      <FieldDescription className="group-has-data-capslock:hidden">
        Mix words and numbers. Avoid ones you use elsewhere.
      </FieldDescription>
      <p className="hidden text-brand text-xs group-has-data-capslock:block">Caps Lock is on.</p>
    </Field>
  );
}
