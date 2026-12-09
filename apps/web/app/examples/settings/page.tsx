import type { Metadata } from "next";
import { ExampleWindow } from "@/components/examples/example-window";
import { SettingsScreen } from "@/components/examples/settings/settings-screen";

export const metadata: Metadata = {
  title: "Settings",
  description:
    "Account and workspace settings with profile form, notification switches, appearance preferences, and delete confirmation.",
};

export default function SettingsExamplePage() {
  return (
    <ExampleWindow label="Settings example">
      <SettingsScreen />
    </ExampleWindow>
  );
}
