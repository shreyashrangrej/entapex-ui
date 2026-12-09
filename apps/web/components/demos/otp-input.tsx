import { Field, FieldDescription, FieldLabel } from "@/components/kit/input";
import {
  OTPInput,
  OTPInputGroup,
  OTPInputSeparator,
  OTPInputSlot,
} from "@/components/kit/otp-input";

export function OtpInputDemo() {
  return (
    <Field className="w-fit">
      <FieldLabel>Verification code</FieldLabel>
      <OTPInput maxLength={6}>
        <OTPInputGroup>
          <OTPInputSlot index={0} />
          <OTPInputSlot index={1} />
          <OTPInputSlot index={2} />
        </OTPInputGroup>
        <OTPInputSeparator />
        <OTPInputGroup>
          <OTPInputSlot index={3} />
          <OTPInputSlot index={4} />
          <OTPInputSlot index={5} />
        </OTPInputGroup>
      </OTPInput>
      <FieldDescription>We sent a 6-digit code to ana@northwind.io.</FieldDescription>
    </Field>
  );
}
