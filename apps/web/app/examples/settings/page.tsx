import type { Metadata } from "next";
import { ExampleWindow } from "@/components/examples/example-window";
import { SettingsExample } from "@/components/examples/settings";

export const metadata: Metadata = {
  title: "Settings",
  description: "Profile, account, notification and appearance settings.",
};

export default function Page() {
  return (
    <ExampleWindow label="Settings example">
      <SettingsExample />
    </ExampleWindow>
  );
}
