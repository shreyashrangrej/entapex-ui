import { MoveHorizontalIcon } from "lucide-react";
import { Field, FieldDescription, FieldLabel } from "@/components/kit/input";
import {
  NumberInput,
  NumberInputControl,
  NumberInputDecrement,
  NumberInputGroup,
  NumberInputIncrement,
  NumberInputScrubArea,
  NumberInputScrubAreaCursor,
} from "@/components/kit/number-input";

export function NumberInputDemo() {
  return (
    <div className="flex w-full max-w-64 flex-col gap-5">
      <Field>
        <NumberInput defaultValue={8} min={1} max={250}>
          <NumberInputScrubArea pixelsPerStep={6}>
            <FieldLabel>Seats</FieldLabel>
            <NumberInputScrubAreaCursor>
              <MoveHorizontalIcon aria-hidden="true" />
            </NumberInputScrubAreaCursor>
          </NumberInputScrubArea>
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
        <FieldDescription>Drag the label sideways, or use the arrow keys.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Monthly budget</FieldLabel>
        <NumberInput
          defaultValue={1200}
          min={0}
          step={50}
          format={{ style: "currency", currency: "USD", maximumFractionDigits: 0 }}
        >
          <NumberInputGroup>
            <NumberInputDecrement />
            <NumberInputControl />
            <NumberInputIncrement />
          </NumberInputGroup>
        </NumberInput>
      </Field>
    </div>
  );
}
