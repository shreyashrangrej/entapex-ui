import { Field, FieldDescription, FieldLabel } from "@/components/kit/input";
import { Listbox, ListboxItem } from "@/components/kit/listbox";

const topics = [
  { value: "comments", label: "Comments on my issues" },
  { value: "mentions", label: "Mentions" },
  { value: "reviews", label: "Review requests" },
  { value: "deploys", label: "Failed deploys" },
  { value: "sign-ins", label: "New sign-ins" },
  { value: "billing", label: "Billing" },
];

export function ListboxDemo() {
  return (
    <Field className="max-w-72">
      <FieldLabel>Email me about</FieldLabel>
      <Listbox multiple activation="automatic" defaultValue={["mentions", "deploys"]}>
        {topics.map((topic) => (
          <ListboxItem key={topic.value} value={topic.value}>
            {topic.label}
          </ListboxItem>
        ))}
      </Listbox>
      <FieldDescription>Hold Shift to select a range, or Ctrl or ⌘ to add one.</FieldDescription>
    </Field>
  );
}
