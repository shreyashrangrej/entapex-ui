import { FileInputDemo } from "@/components/demos/file-input";
import { LabelDemo } from "@/components/demos/label";
import { ListboxDemo } from "@/components/demos/listbox";
import { NumberInputDemo } from "@/components/demos/number-input";
import { OtpInputDemo } from "@/components/demos/otp-input";
import { PasswordInputDemo } from "@/components/demos/password-input";
import { RatingDemo } from "@/components/demos/rating";
import { TokenInputDemo } from "@/components/demos/token-input";
import type { LibraryComponent } from "@/lib/registry";

/** Batch A of the library. Each entry's demo lives in components/demos/<slug>.tsx. */
export const batchA: LibraryComponent[] = [
  {
    slug: "label",
    name: "Label",
    category: "Forms",
    entry: "label",
    description: "Names any control, even a radio group or a slider, and a press on it reaches it.",
    Demo: LabelDemo,
  },
  {
    slug: "password-input",
    name: "Password Input",
    category: "Forms",
    entry: "password-input",
    description: "A password field with a button that shows and hides what's typed.",
    Demo: PasswordInputDemo,
  },
  {
    slug: "number-input",
    name: "Number Input",
    category: "Forms",
    entry: "number-input",
    description: "Steps a number with buttons, arrow keys or a drag, formatted for the locale.",
    Demo: NumberInputDemo,
  },
  {
    slug: "otp-input",
    name: "OTP Input",
    category: "Forms",
    entry: "otp-input",
    description: "Takes a one-time code a character per slot, and fills them all from a paste.",
    Demo: OtpInputDemo,
  },
  {
    slug: "file-input",
    name: "File Input",
    category: "Forms",
    entry: "file-input",
    description: "Chooses, drops or pastes files, checks them and lists them for a form.",
    Demo: FileInputDemo,
  },
  {
    slug: "token-input",
    name: "Token Input",
    category: "Forms",
    entry: "token-input",
    description: "A text field that holds mentions and other tokens that delete as one piece.",
    Demo: TokenInputDemo,
  },
  {
    slug: "rating",
    name: "Rating",
    category: "Forms",
    entry: "rating",
    description: "Picks a score from a row of stars, or shows an average like 4.6.",
    Demo: RatingDemo,
  },
  {
    slug: "listbox",
    name: "Listbox",
    category: "Pickers",
    entry: "listbox",
    description: "Chooses one or several options from a list that stays in view.",
    Demo: ListboxDemo,
  },
];
