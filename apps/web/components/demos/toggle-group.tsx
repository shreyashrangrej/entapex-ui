import { BoldIcon, ItalicIcon, StrikethroughIcon, UnderlineIcon } from "lucide-react";
import { Toggle, ToggleGroup } from "@/components/kit/toggle-group";

const marks = [
  { value: "bold", label: "Bold", Icon: BoldIcon },
  { value: "italic", label: "Italic", Icon: ItalicIcon },
  { value: "underline", label: "Underline", Icon: UnderlineIcon },
  { value: "strike", label: "Strikethrough", Icon: StrikethroughIcon },
];

export function ToggleGroupDemo() {
  return (
    <ToggleGroup aria-label="Text style" multiple defaultValue={["bold"]}>
      {marks.map(({ value, label, Icon }) => (
        <Toggle key={value} value={value} aria-label={label}>
          <Icon aria-hidden="true" />
        </Toggle>
      ))}
    </ToggleGroup>
  );
}
