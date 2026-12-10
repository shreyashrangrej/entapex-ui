"use client";

import {
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  ChevronsUpIcon,
  CircleCheckIcon,
  CircleDashedIcon,
  CircleDotIcon,
  CircleIcon,
  CopyIcon,
  EllipsisIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
} from "lucide-react";
import { type FormEvent, useState } from "react";
import { Avatar, AvatarFallback } from "@/components/kit/avatar";
import { Button, buttonStyles } from "@/components/kit/button";
import { Checkbox } from "@/components/kit/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/kit/dialog";
import { Field, FieldError, FieldLabel, fieldControl, Input } from "@/components/kit/input";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/kit/menu";
import {
  Pagination,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from "@/components/kit/pagination";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/kit/select";
import { toast } from "@/components/kit/toast";
import { cn } from "@/lib/utils";

const STATUSES = {
  backlog: { label: "Backlog", icon: CircleDashedIcon, tone: "text-faint" },
  todo: { label: "Todo", icon: CircleIcon, tone: "text-muted-foreground" },
  progress: { label: "In progress", icon: CircleDotIcon, tone: "text-brand" },
  done: { label: "Done", icon: CircleCheckIcon, tone: "text-success" },
} as const;
const PRIORITIES = {
  low: { label: "Low", icon: ArrowDownIcon },
  medium: { label: "Medium", icon: ArrowRightIcon },
  high: { label: "High", icon: ArrowUpIcon },
  urgent: { label: "Urgent", icon: ChevronsUpIcon },
} as const;
type Status = keyof typeof STATUSES;
type Priority = keyof typeof PRIORITIES;
type Task = {
  id: string;
  title: string;
  label: "Bug" | "Feature" | "Docs";
  status: Status;
  priority: Priority;
  assignee: string;
  due: string;
};

const PEOPLE: Record<string, string> = {
  AR: "Ana Ruiz",
  KO: "Kofi Owusu",
  LM: "Lena Meyer",
  JT: "Jun Takahashi",
  SP: "Sara Poli",
};

const TASKS: Task[] = [
  ["Card form loses the postcode on back navigation", "Bug", "progress", "urgent", "AR", "Dec 10"],
  ["Retry failed webhooks with backoff", "Feature", "progress", "high", "KO", "Dec 12"],
  ["Document the refunds endpoint", "Docs", "todo", "medium", "LM", "Dec 15"],
  ["Invoice PDF cuts off long company names", "Bug", "todo", "high", "JT", "Dec 11"],
  ["Add CSV export to the payouts table", "Feature", "backlog", "low", "SP", "Dec 22"],
  ["Rate limit the login endpoint per IP", "Feature", "done", "urgent", "KO", "Dec 05"],
  ["Explain test vs live keys in the quickstart", "Docs", "done", "medium", "LM", "Dec 04"],
  ["Currency selector ignores the browser locale", "Bug", "todo", "medium", "AR", "Dec 16"],
  ["Show a receipt preview before sending", "Feature", "backlog", "medium", "SP", "Jan 08"],
  ["Dark mode contrast on the status badges", "Bug", "done", "low", "JT", "Dec 03"],
  ["Search customers by last four digits", "Feature", "progress", "medium", "AR", "Dec 18"],
  ["Migration guide from API v1 to v2", "Docs", "progress", "high", "LM", "Dec 19"],
  ["Timezone off by one on monthly reports", "Bug", "todo", "urgent", "KO", "Dec 11"],
  ["Bulk archive for old disputes", "Feature", "backlog", "low", "JT", "Jan 12"],
  ["Payout schedule page shows stale dates", "Bug", "done", "high", "SP", "Dec 02"],
  ["Glossary for dispute reasons", "Docs", "backlog", "low", "LM", "Jan 15"],
  ["Saved filters on the payments list", "Feature", "todo", "medium", "AR", "Dec 20"],
  ["Copy button misses the last character on Safari", "Bug", "progress", "medium", "JT", "Dec 13"],
  ["Webhooks signing secret rotation", "Feature", "todo", "high", "KO", "Dec 17"],
  ["Error codes reference page", "Docs", "done", "medium", "LM", "Nov 28"],
  ["Mobile checkout button sits under the keyboard", "Bug", "todo", "high", "SP", "Dec 12"],
].map(([title, label, status, priority, assignee, due], index) => ({
  id: `NW-${142 - index}`,
  title,
  label,
  status,
  priority,
  assignee,
  due,
})) as Task[];

const PAGE_SIZE = 8;
const statusItems = [
  { value: "all", label: "All statuses" },
  ...Object.entries(STATUSES).map(([value, s]) => ({ value, label: s.label })),
];
const priorityItems = [
  { value: "all", label: "All priorities" },
  ...Object.entries(PRIORITIES).map(([value, p]) => ({ value, label: p.label })),
];

export function TasksExample() {
  const [tasks, setTasks] = useState(TASKS);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [page, setPage] = useState(1);

  const visible = tasks.filter(
    (task) =>
      (status === "all" || task.status === status) &&
      (priority === "all" || task.priority === priority) &&
      `${task.id} ${task.title}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE));
  const current = Math.min(page, pageCount);
  const rows = visible.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);
  const checkedOnPage = rows.filter((task) => selected.has(task.id)).length;
  const open = tasks.filter((task) => task.status !== "done").length;

  function filter(update: () => void) {
    update();
    setPage(1);
  }

  function toggle(ids: string[], on: boolean) {
    setSelected((previous) => {
      const next = new Set(previous);
      for (const id of ids) on ? next.add(id) : next.delete(id);
      return next;
    });
  }

  function update(ids: string[], change: (task: Task) => Task | null, message: string) {
    setTasks((previous) =>
      previous.flatMap((task) => (ids.includes(task.id) ? (change(task) ?? []) : [task])),
    );
    toggle(ids, false);
    toast(message);
  }

  function create(task: Omit<Task, "id">) {
    const id = `NW-${Math.max(142, ...tasks.map((task) => Number(task.id.slice(3)))) + 1}`;
    setTasks((previous) => [{ id, ...task }, ...previous]);
    toast("Task created", { description: `${id} · ${task.title}` });
  }

  const selection = [...selected];

  return (
    <div className="flex min-h-[44rem] flex-col gap-5 p-4 sm:p-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="font-semibold text-2xl tracking-tight">Sprint 24</h2>
          <p className="text-muted-foreground text-sm">
            {open} open of {tasks.length} · ends Friday, Dec 18
          </p>
        </div>
        <NewTaskDialog onCreate={create} />
      </header>

      <div className="flex flex-wrap items-center gap-2">
        <div className={cn(fieldControl, "flex w-full items-center gap-2 sm:w-64")}>
          <SearchIcon aria-hidden="true" className="size-4 shrink-0 text-faint" />
          <input
            type="search"
            aria-label="Search tasks"
            placeholder="Search tasks"
            value={query}
            onChange={(event) => filter(() => setQuery(event.target.value))}
            className="h-full min-w-0 flex-1 bg-transparent outline-none placeholder:text-faint"
          />
        </div>
        <Select
          items={statusItems}
          value={status}
          onValueChange={(value) => filter(() => setStatus(String(value ?? "all")))}
        >
          <SelectTrigger aria-label="Status" className="w-40" />
          <SelectContent>
            {statusItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          items={priorityItems}
          value={priority}
          onValueChange={(value) => filter(() => setPriority(String(value ?? "all")))}
        >
          <SelectTrigger aria-label="Priority" className="w-40" />
          <SelectContent>
            {priorityItems.map((item) => (
              <SelectItem key={item.value} value={item.value}>
                {item.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {selection.length > 0 && (
          <div className="flex items-center gap-2 sm:ml-auto">
            <span className="text-muted-foreground text-sm tabular-nums">
              {selection.length} selected
            </span>
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                update(selection, (task) => ({ ...task, status: "done" }), "Marked as done")
              }
            >
              Mark done
            </Button>
            <Button
              variant="outline"
              size="sm"
              className="text-destructive"
              onClick={() => update(selection, () => null, `Deleted ${selection.length}`)}
            >
              Delete
            </Button>
          </div>
        )}
      </div>

      <div className="relative overflow-x-auto rounded-xl border">
        <table className="w-full min-w-[46rem] text-sm">
          <thead className="bg-muted/50 text-left text-muted-foreground">
            <tr className="border-b">
              <th scope="col" className="w-10 py-2.5 pl-4 align-middle [&>*]:align-middle">
                <Checkbox
                  aria-label="Select this page"
                  disabled={rows.length === 0}
                  checked={
                    checkedOnPage === 0
                      ? false
                      : checkedOnPage === rows.length
                        ? true
                        : "indeterminate"
                  }
                  onCheckedChange={(checked) =>
                    toggle(
                      rows.map((task) => task.id),
                      checked === true,
                    )
                  }
                />
              </th>
              <th scope="col" className="px-3 py-2.5 font-medium">
                Task
              </th>
              <th scope="col" className="w-36 px-3 py-2.5 font-medium">
                Status
              </th>
              <th scope="col" className="w-28 px-3 py-2.5 font-medium">
                Priority
              </th>
              <th scope="col" className="w-16 px-3 py-2.5 font-medium">
                <span className="sr-only">Assignee</span>
              </th>
              <th scope="col" className="w-20 px-3 py-2.5 font-medium">
                Due
              </th>
              <th scope="col" className="w-12 pr-3">
                <span className="sr-only">Actions</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((task) => {
              const s = STATUSES[task.status];
              const p = PRIORITIES[task.priority];
              return (
                <tr
                  key={task.id}
                  data-selected={selected.has(task.id) || undefined}
                  className="h-12 border-b transition-colors duration-150 last:border-0 hover:bg-muted/40 data-selected:bg-brand-soft/40"
                >
                  <td className="pl-4 [&>*]:align-middle">
                    <Checkbox
                      aria-label={`Select ${task.id}`}
                      checked={selected.has(task.id)}
                      onCheckedChange={(checked) => toggle([task.id], checked === true)}
                    />
                  </td>
                  <td className="px-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="w-14 shrink-0 text-muted-foreground tabular-nums">
                        {task.id}
                      </span>
                      <span className="shrink-0 rounded-md border px-1.5 py-0.5 text-muted-foreground text-xs">
                        {task.label}
                      </span>
                      <span
                        className={cn(
                          "truncate",
                          task.status === "done" && "text-muted-foreground line-through",
                        )}
                      >
                        {task.title}
                      </span>
                    </div>
                  </td>
                  <td className="px-3">
                    <span className="flex items-center gap-2">
                      <s.icon aria-hidden="true" className={cn("size-4", s.tone)} />
                      {s.label}
                    </span>
                  </td>
                  <td className="px-3">
                    <span className="flex items-center gap-2 text-muted-foreground">
                      <p.icon aria-hidden="true" className="size-4" />
                      {p.label}
                    </span>
                  </td>
                  <td className="px-3">
                    <Avatar className="size-7 text-[11px]" title={PEOPLE[task.assignee]}>
                      <AvatarFallback>{task.assignee}</AvatarFallback>
                    </Avatar>
                    <span className="sr-only">{PEOPLE[task.assignee]}</span>
                  </td>
                  <td className="px-3 text-muted-foreground tabular-nums">{task.due}</td>
                  <td className="pr-3 text-right">
                    <Menu>
                      <MenuTrigger
                        aria-label={`Actions for ${task.id}`}
                        className={buttonStyles({
                          variant: "ghost",
                          size: "icon",
                          className: "size-8",
                        })}
                      >
                        <EllipsisIcon aria-hidden="true" />
                      </MenuTrigger>
                      <MenuContent>
                        <MenuItem
                          value="done"
                          disabled={task.status === "done"}
                          onClick={() =>
                            update(
                              [task.id],
                              (t) => ({ ...t, status: "done" }),
                              `${task.id} marked as done`,
                            )
                          }
                        >
                          <CircleCheckIcon aria-hidden="true" />
                          Mark as done
                        </MenuItem>
                        <MenuItem
                          value="copy"
                          onClick={() => {
                            navigator.clipboard?.writeText(task.id).catch(() => {});
                            toast(`Copied ${task.id}`);
                          }}
                        >
                          <CopyIcon aria-hidden="true" />
                          Copy ID
                        </MenuItem>
                        <MenuSeparator />
                        <MenuItem
                          value="delete"
                          className="text-destructive [&_svg]:text-destructive"
                          onClick={() => update([task.id], () => null, `Deleted ${task.id}`)}
                        >
                          <Trash2Icon aria-hidden="true" />
                          Delete
                        </MenuItem>
                      </MenuContent>
                    </Menu>
                  </td>
                </tr>
              );
            })}
            {rows.length === 0 && (
              <tr>
                <td colSpan={7} className="h-40 text-center text-muted-foreground">
                  No tasks match these filters.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <footer className="mt-auto flex flex-wrap items-center justify-between gap-3 text-muted-foreground text-sm">
        <span className="tabular-nums">
          {visible.length === 0
            ? "0 tasks"
            : `${(current - 1) * PAGE_SIZE + 1}–${(current - 1) * PAGE_SIZE + rows.length} of ${visible.length}`}
        </span>
        <Pagination
          aria-label="Task pages"
          pageCount={pageCount}
          page={current}
          onPageChange={setPage}
        >
          <PaginationList>
            {({ items }) => (
              <>
                <PaginationItem>
                  <PaginationPrevious />
                </PaginationItem>
                {items.map((item) =>
                  typeof item === "number" ? (
                    <PaginationItem key={item}>
                      <PaginationLink page={item} />
                    </PaginationItem>
                  ) : null,
                )}
                <PaginationItem>
                  <PaginationNext />
                </PaginationItem>
              </>
            )}
          </PaginationList>
        </Pagination>
      </footer>
    </div>
  );
}

function NewTaskDialog({ onCreate }: { onCreate: (task: Omit<Task, "id">) => void }) {
  const [open, setOpen] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onCreate({
      title: String(data.get("title")),
      label: data.get("label") as Task["label"],
      status: "todo",
      priority: data.get("priority") as Priority,
      assignee: "AR",
      due: "Dec 18",
    });
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger className={buttonStyles()}>
        <PlusIcon aria-hidden="true" />
        New task
      </DialogTrigger>
      <DialogContent>
        <form onSubmit={submit} className="flex flex-col gap-5">
          <div className="flex flex-col gap-2">
            <DialogTitle>New task</DialogTitle>
            <DialogDescription>It goes into Sprint 24, assigned to you.</DialogDescription>
          </div>
          <Field name="title">
            <FieldLabel>Title</FieldLabel>
            <Input placeholder="What needs doing?" required autoFocus />
            <FieldError match="valueMissing">Give the task a title.</FieldError>
          </Field>
          <div className="grid grid-cols-2 gap-3">
            <Field name="label">
              <FieldLabel>Type</FieldLabel>
              <Select items={LABELS} defaultValue="Feature" name="label">
                <SelectTrigger />
                <SelectContent>
                  {LABELS.map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
            <Field name="priority">
              <FieldLabel>Priority</FieldLabel>
              <Select items={priorityItems.slice(1)} defaultValue="medium" name="priority">
                <SelectTrigger />
                <SelectContent>
                  {priorityItems.slice(1).map((item) => (
                    <SelectItem key={item.value} value={item.value}>
                      {item.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>
          <div className="flex justify-end gap-2">
            <DialogClose className={buttonStyles({ variant: "outline" })}>Cancel</DialogClose>
            <Button type="submit">Create task</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

const LABELS = [
  { value: "Feature", label: "Feature" },
  { value: "Bug", label: "Bug" },
  { value: "Docs", label: "Docs" },
];
