import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/kit/autocomplete";
import { Field, FieldDescription, FieldLabel } from "@/components/kit/input";

const titles = [
  "Backend Engineer",
  "Data Scientist",
  "Design Engineer",
  "Engineering Manager",
  "Frontend Engineer",
  "Product Designer",
  "Product Manager",
  "Site Reliability Engineer",
  "Staff Engineer",
  "Technical Writer",
];

export function AutocompleteDemo() {
  return (
    <Field className="w-72 max-w-full">
      <FieldLabel>Job title</FieldLabel>
      <Autocomplete>
        <AutocompleteInput placeholder="e.g. Product Designer" />
        <AutocompleteContent>
          <AutocompleteEmpty>No suggestions. Your own title works too.</AutocompleteEmpty>
          <AutocompleteList>
            {titles.map((title) => (
              <AutocompleteItem key={title} value={title} />
            ))}
          </AutocompleteList>
        </AutocompleteContent>
      </Autocomplete>
      <FieldDescription>Pick a suggestion or type your own.</FieldDescription>
    </Field>
  );
}
