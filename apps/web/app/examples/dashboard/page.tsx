import type { Metadata } from "next";
import { DashboardScreen } from "@/components/examples/dashboard/dashboard-screen";
import { ExampleWindow } from "@/components/examples/example-window";

export const metadata: Metadata = {
  title: "Dashboard",
  description:
    "Analytics dashboard with KPI tiles, time-range revenue chart, channel progress bars, and orders table.",
};

export default function DashboardExamplePage() {
  return (
    <ExampleWindow label="Dashboard example">
      <DashboardScreen />
    </ExampleWindow>
  );
}
