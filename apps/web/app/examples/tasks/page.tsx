import type { Metadata } from "next";
import { ExampleWindow } from "@/components/examples/example-window";
import { TasksExample } from "@/components/examples/tasks";

export const metadata: Metadata = {
  title: "Tasks",
  description: "A sprint's tasks with filters, selection, pagination and a new-task dialog.",
};

export default function Page() {
  return (
    <ExampleWindow label="Tasks example">
      <TasksExample />
    </ExampleWindow>
  );
}
