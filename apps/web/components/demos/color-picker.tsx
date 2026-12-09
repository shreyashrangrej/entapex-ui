import {
  ColorPicker,
  ColorPickerArea,
  ColorPickerEyeDropper,
  ColorPickerInput,
  ColorPickerSlider,
  ColorPickerSwatch,
  ColorPickerSwatches,
  ColorPickerSwatchItem,
} from "@/components/kit/color-picker";
import { Field, FieldLabel } from "@/components/kit/input";

const presets = [
  "#e5484d",
  "#f76b15",
  "#ffc53d",
  "#30a46c",
  "#12a594",
  "#0090ff",
  "#6e56cf",
  "#d6409f",
];

export function ColorPickerDemo() {
  return (
    <Field className="w-64 max-w-full">
      <FieldLabel>Brand colour</FieldLabel>
      <ColorPicker name="brand" defaultValue="#6e56cf">
        <ColorPickerArea />
        <ColorPickerSlider channel="hue" />
        <div className="flex items-center gap-2">
          <ColorPickerSwatch />
          <ColorPickerInput aria-label="Hex" />
          <ColorPickerEyeDropper />
        </div>
        <ColorPickerSwatches aria-label="Presets">
          {presets.map((preset) => (
            <ColorPickerSwatchItem key={preset} value={preset} />
          ))}
        </ColorPickerSwatches>
      </ColorPicker>
    </Field>
  );
}
