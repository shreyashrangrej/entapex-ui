import { AutocompleteDemo } from "@/components/demos/autocomplete";
import { CalendarDemo } from "@/components/demos/calendar";
import { ColorPickerDemo } from "@/components/demos/color-picker";
import { ComboboxDemo } from "@/components/demos/combobox";
import { DateInputDemo } from "@/components/demos/date-input";
import { DatePickerDemo } from "@/components/demos/date-picker";
import { TimeInputDemo } from "@/components/demos/time-input";
import type { LibraryComponent } from "@/lib/registry";

/** Batch B of the library. Each entry's demo lives in components/demos/<slug>.tsx. */
export const batchB: LibraryComponent[] = [
  {
    slug: "combobox",
    name: "Combobox",
    category: "Pickers",
    entry: "combobox",
    description: "Finds an option by typing, with grouped results and the matching letters marked.",
    Demo: ComboboxDemo,
  },
  {
    slug: "autocomplete",
    name: "Autocomplete",
    category: "Pickers",
    entry: "autocomplete",
    description: "A text field that suggests values as you type but accepts anything.",
    Demo: AutocompleteDemo,
  },
  {
    slug: "calendar",
    name: "Calendar",
    category: "Pickers",
    entry: "calendar",
    description: "Picks a date or a range from a month grid you can drive with the arrow keys.",
    Demo: CalendarDemo,
  },
  {
    slug: "date-input",
    name: "Date Input",
    category: "Pickers",
    entry: "date-input",
    description: "Types a date one part at a time, in the order your language writes it.",
    Demo: DateInputDemo,
  },
  {
    slug: "date-picker",
    name: "Date Picker",
    category: "Pickers",
    entry: "date-picker",
    description: "A date field you can type in, or pick from a calendar that opens below it.",
    Demo: DatePickerDemo,
  },
  {
    slug: "time-input",
    name: "Time Input",
    category: "Pickers",
    entry: "time-input",
    description: "Types a time one part at a time, on the clock your language uses.",
    Demo: TimeInputDemo,
  },
  {
    slug: "color-picker",
    name: "Color Picker",
    category: "Pickers",
    entry: "color-picker",
    description: "Picks a colour by dragging, typing any CSS colour or choosing a preset.",
    Demo: ColorPickerDemo,
  },
];
