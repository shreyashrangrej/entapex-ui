import type { Metadata } from "next";
import { ExampleWindow } from "@/components/examples/example-window";
import { TasksScreen } from "@/components/examples/tasks/tasks-screen";

export const metadata: Metadata = {
  title: "Tasks",
  description:
    "Issue list with search and select filters, indeterminate bulk selection, row menus, pagination, and a creation dialog.",
};

export default function TasksExamplePage() {
  return (
    <ExampleWindow label="Tasks example">
      <TasksScreen />
    </ExampleWindow>
  );
}
