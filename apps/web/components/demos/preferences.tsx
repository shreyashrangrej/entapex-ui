"use client";

import { createLocalStorage, createPreference } from "@ui-sdk/core";
import { Preferences, usePreference } from "@/components/kit/preferences";
import { SegmentedControl, SegmentedControlItem } from "@/components/kit/segmented-control";

// Saved in this browser, and applied by Preferences' inline script before the page paints.
const density = createPreference({
  values: ["comfortable", "compact"],
  defaultValue: "comfortable",
  attribute: "data-density",
  storage: createLocalStorage("entapex-demo-density"),
});

const inbox = [
  { from: "Kofi Mensah", subject: "Release notes for 2.4 are ready" },
  { from: "Sana Lee", subject: "Can we move the design review?" },
  { from: "Mateo Ruiz", subject: "Invoice #1042 from Northwind" },
];

export function PreferencesDemo() {
  const { value } = usePreference(density);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <SegmentedControl
        aria-label="Density"
        value={value}
        onValueChange={(next) => density.set(next as typeof value)}
        className="self-start"
      >
        <SegmentedControlItem value="comfortable">Comfortable</SegmentedControlItem>
        <SegmentedControlItem value="compact">Compact</SegmentedControlItem>
      </SegmentedControl>
      <Preferences preferences={[density]}>
        <ul aria-label="Inbox" className="divide-y rounded-xl border bg-card text-sm shadow-xs">
          {inbox.map((mail) => (
            <li
              key={mail.subject}
              className="flex flex-col gap-0.5 px-4 py-3 transition-[padding] duration-200 ease-snappy in-data-[density=compact]:flex-row in-data-[density=compact]:gap-3 in-data-[density=compact]:py-1.5"
            >
              <span className="shrink-0 font-medium">{mail.from}</span>
              <span className="truncate text-muted-foreground">{mail.subject}</span>
            </li>
          ))}
        </ul>
      </Preferences>
      <p className="text-muted-foreground text-xs">Reload the page: your choice stays.</p>
    </div>
  );
}
