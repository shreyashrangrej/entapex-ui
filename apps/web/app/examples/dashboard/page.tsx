import type { Metadata } from "next";
import { DashboardExample } from "@/components/examples/dashboard";
import { ExampleWindow } from "@/components/examples/example-window";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "Website analytics: visitors, top pages and sources over a chosen range.",
};

export default function Page() {
  return (
    <ExampleWindow label="Dashboard example">
      <DashboardExample />
    </ExampleWindow>
  );
}
