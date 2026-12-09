import { Checkbox } from "@/components/kit/checkbox";

const tasks = [
  { label: "Write the release notes", done: true },
  { label: "Update the changelog", done: false },
  { label: "Tag the release", done: false },
];

export function CheckboxDemo() {
  return (
    <div className="flex flex-col gap-3">
      {tasks.map((task) => (
        <label key={task.label} className="flex items-center gap-3 text-sm">
          <Checkbox defaultChecked={task.done} />
          {task.label}
        </label>
      ))}
    </div>
  );
}
