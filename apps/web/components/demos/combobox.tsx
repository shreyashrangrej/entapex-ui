import { Fragment } from "react";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
  ComboboxSeparator,
} from "@/components/kit/combobox";
import { Field, FieldLabel } from "@/components/kit/input";

const timezones = [
  {
    region: "Americas",
    cities: [
      { value: "America/New_York", label: "New York", keywords: ["eastern", "est"] },
      { value: "America/Chicago", label: "Chicago", keywords: ["central", "cst"] },
      { value: "America/Denver", label: "Denver", keywords: ["mountain", "mst"] },
      { value: "America/Los_Angeles", label: "Los Angeles", keywords: ["pacific", "pst"] },
      { value: "America/Sao_Paulo", label: "São Paulo", keywords: ["brasil"] },
    ],
  },
  {
    region: "Europe",
    cities: [
      { value: "Europe/London", label: "London", keywords: ["gmt", "uk"] },
      { value: "Europe/Paris", label: "Paris", keywords: ["cet"] },
      { value: "Europe/Berlin", label: "Berlin", keywords: ["cet", "deutschland"] },
      { value: "Europe/Madrid", label: "Madrid", keywords: ["cet", "españa"] },
    ],
  },
  {
    region: "Asia & Pacific",
    cities: [
      { value: "Asia/Tokyo", label: "Tokyo", keywords: ["jst", "日本"] },
      { value: "Asia/Singapore", label: "Singapore", keywords: ["sgt"] },
      { value: "Asia/Kolkata", label: "Kolkata", keywords: ["ist", "india"] },
      { value: "Australia/Sydney", label: "Sydney", keywords: ["aest"] },
    ],
  },
];

export function ComboboxDemo() {
  return (
    <Field className="w-64 max-w-full">
      <FieldLabel>Timezone</FieldLabel>
      <Combobox defaultValue="Europe/Berlin">
        <ComboboxInput placeholder="Search cities…" />
        <ComboboxContent>
          <ComboboxEmpty>No cities found.</ComboboxEmpty>
          <ComboboxList>
            {timezones.map((group, index) => (
              <Fragment key={group.region}>
                {index > 0 && <ComboboxSeparator />}
                <ComboboxGroup>
                  <ComboboxGroupLabel>{group.region}</ComboboxGroupLabel>
                  {group.cities.map((city) => (
                    <ComboboxItem
                      key={city.value}
                      value={city.value}
                      label={city.label}
                      keywords={city.keywords}
                    />
                  ))}
                </ComboboxGroup>
              </Fragment>
            ))}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </Field>
  );
}
