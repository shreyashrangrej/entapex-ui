"use client";

import {
  AlertCircleIcon,
  ArrowDownIcon,
  ArrowRightIcon,
  ArrowUpIcon,
  CheckCircle2Icon,
  CircleDashedIcon,
  CircleIcon,
  CopyIcon,
  EllipsisIcon,
  EyeIcon,
  KanbanIcon,
  ListChecksIcon,
  MessageSquareIcon,
  PlayIcon,
  SearchIcon,
  TableIcon,
  TimerIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback } from "@/components/kit/avatar";
import { Button, buttonStyles } from "@/components/kit/button";
import { Checkbox } from "@/components/kit/checkbox";
import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/kit/hover-card";
import { Input } from "@/components/kit/input";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/kit/menu";
import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from "@/components/kit/pagination";
import { Progress } from "@/components/kit/progress";
import { ScrollArea } from "@/components/kit/scroll-area";
import { SegmentedControl, SegmentedControlItem } from "@/components/kit/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/kit/select";
import { toast } from "@/components/kit/toast";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/kit/tooltip";
import { cn } from "@/lib/utils";
import {
  ASSIGNEE_FILTER_OPTIONS,
  ASSIGNEES,
  INITIAL_TASKS,
  LABEL_FILTER_OPTIONS,
  PRIORITY_FILTER_OPTIONS,
  PRIORITY_OPTIONS,
  PRIORITY_WEIGHT,
  SORT_OPTIONS,
  STATUS_FILTER_OPTIONS,
  STATUS_OPTIONS,
  type TaskItem,
  type TaskLabel,
  type TaskPriority,
  type TaskStatus,
} from "./data";
import { NewTaskDialog } from "./new-task-dialog";
import { TaskDetailDialog } from "./task-detail-dialog";

const PAGE_SIZE = 8;

const STATUS_META: Record<TaskStatus, { icon: typeof CircleIcon; tone: string; pill: string }> = {
  Backlog: {
    icon: CircleDashedIcon,
    tone: "text-faint",
    pill: "bg-muted/70 text-muted-foreground",
  },
  Todo: {
    icon: CircleIcon,
    tone: "text-muted-foreground",
    pill: "bg-muted text-foreground",
  },
  "In Progress": {
    icon: TimerIcon,
    tone: "text-brand",
    pill: "bg-brand-soft text-brand-soft-foreground",
  },
  "In Review": {
    icon: EyeIcon,
    tone: "text-foreground",
    pill: "bg-accent text-foreground border",
  },
  Done: {
    icon: CheckCircle2Icon,
    tone: "text-success",
    pill: "bg-success-soft text-success-foreground",
  },
};

const PRIORITY_META: Record<TaskPriority, { icon: typeof ArrowRightIcon; tone: string }> = {
  Urgent: { icon: AlertCircleIcon, tone: "text-destructive" },
  High: { icon: ArrowUpIcon, tone: "text-foreground" },
  Medium: { icon: ArrowRightIcon, tone: "text-muted-foreground" },
  Low: { icon: ArrowDownIcon, tone: "text-faint" },
};

const LABEL_BADGE: Record<TaskLabel, string> = {
  Bug: "border-destructive/30 bg-destructive/10 text-destructive",
  Feature: "border-brand/25 bg-brand-soft text-brand-soft-foreground",
  Infra: "border-border bg-muted text-muted-foreground",
  Docs: "border-border bg-background text-muted-foreground",
};

const rowMenuTrigger = buttonStyles({
  variant: "ghost",
  size: "icon",
  className: "text-muted-foreground hover:text-foreground",
});

export function TasksScreen() {
  const [tasks, setTasks] = useState<TaskItem[]>(() => [...INITIAL_TASKS]);
  const [nextNumber, setNextNumber] = useState(242);
  const [viewMode, setViewMode] = useState<"table" | "board">("table");
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [labelFilter, setLabelFilter] = useState<string>("all");
  const [assigneeFilter, setAssigneeFilter] = useState<string>("all");
  const [sortBy, setSortBy] = useState<"newest" | "priority" | "estimate">("newest");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(() => new Set());
  const [activeTaskId, setActiveTaskId] = useState<string | null>(null);
  const [page, setPage] = useState(1);

  const normalizedQuery = query.trim().toLowerCase();
  const filtered = tasks
    .filter((task) => {
      if (statusFilter !== "all" && task.status !== statusFilter) return false;
      if (priorityFilter !== "all" && task.priority !== priorityFilter) return false;
      if (labelFilter !== "all" && task.label !== labelFilter) return false;
      if (assigneeFilter !== "all" && task.assignee.id !== assigneeFilter) return false;
      if (
        normalizedQuery &&
        !task.title.toLowerCase().includes(normalizedQuery) &&
        !task.id.toLowerCase().includes(normalizedQuery) &&
        !task.assignee.name.toLowerCase().includes(normalizedQuery)
      ) {
        return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (sortBy === "priority") return PRIORITY_WEIGHT[b.priority] - PRIORITY_WEIGHT[a.priority];
      if (sortBy === "estimate") return b.estimate - a.estimate;
      return 0;
    });

  const pageCount = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, pageCount);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageTasks = filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const pageSelectedCount = pageTasks.filter((task) => selectedIds.has(task.id)).length;
  const allPageSelected = pageTasks.length > 0 && pageSelectedCount === pageTasks.length;
  const somePageSelected = pageSelectedCount > 0 && pageSelectedCount < pageTasks.length;
  const filteredSelectedCount = filtered.filter((task) => selectedIds.has(task.id)).length;

  const hasFilters =
    normalizedQuery.length > 0 ||
    statusFilter !== "all" ||
    priorityFilter !== "all" ||
    labelFilter !== "all" ||
    assigneeFilter !== "all";

  // Sprint metrics
  const doneTasks = tasks.filter((t) => t.status === "Done");
  const inProgressTasks = tasks.filter((t) => t.status === "In Progress");
  const inReviewTasks = tasks.filter((t) => t.status === "In Review");
  const openTasks = tasks.filter((t) => t.status !== "Done");
  const urgentOpenCount = openTasks.filter((t) => t.priority === "Urgent").length;
  const totalPoints = tasks.reduce((sum, t) => sum + t.estimate, 0);
  const donePoints = doneTasks.reduce((sum, t) => sum + t.estimate, 0);
  const completionPct = tasks.length > 0 ? Math.round((doneTasks.length / tasks.length) * 100) : 0;

  const activeTask = tasks.find((t) => t.id === activeTaskId) ?? null;

  function handleToggleAllOnPage(checked: boolean | "indeterminate") {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked === true) {
        for (const task of pageTasks) next.add(task.id);
      } else {
        for (const task of pageTasks) next.delete(task.id);
      }
      return next;
    });
  }

  function handleToggleRow(id: string) {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function handleCreateTask(task: TaskItem) {
    setTasks((prev) => [task, ...prev]);
    setNextNumber((num) => num + 1);
    setPage(1);
    toast("Task created", { description: `Added ${task.id}: ${task.title}` });
  }

  function handleUpdateTask(updated: TaskItem) {
    setTasks((prev) => prev.map((row) => (row.id === updated.id ? updated : row)));
  }

  function handleDeleteTask(id: string) {
    setTasks((prev) => prev.filter((row) => row.id !== id));
    setSelectedIds((prev) => {
      if (!prev.has(id)) return prev;
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
    toast("Task removed", { description: `Deleted ${id}.` });
  }

  function handleRowAction(task: TaskItem, action: string) {
    if (action === "inspect") {
      setActiveTaskId(task.id);
      return;
    }
    if (action === "in-progress") {
      handleUpdateTask({ ...task, status: "In Progress", updatedAt: "Dec 09" });
      toast("Status updated", { description: `${task.id} moved to In Progress.` });
      return;
    }
    if (action === "done") {
      handleUpdateTask({ ...task, status: "Done", updatedAt: "Dec 09" });
      toast("Status updated", { description: `${task.id} marked as Done.` });
      return;
    }
    if (action === "duplicate") {
      const copyId = `KES-${nextNumber}`;
      setNextNumber((num) => num + 1);
      const copy: TaskItem = {
        ...task,
        id: copyId,
        title: `${task.title} (copy)`,
        updatedAt: "Dec 09",
      };
      setTasks((prev) => [copy, ...prev]);
      setPage(1);
      toast("Task duplicated", { description: `Created ${copyId} from ${task.id}.` });
      return;
    }
    if (action === "copy-id") {
      toast("ID copied", { description: `${task.id} copied to clipboard.` });
      return;
    }
    if (action === "delete") {
      handleDeleteTask(task.id);
    }
  }

  function handleBulkStatus(status: TaskStatus) {
    const count = selectedIds.size;
    if (count === 0) return;
    setTasks((prev) =>
      prev.map((task) =>
        selectedIds.has(task.id) ? { ...task, status, updatedAt: "Dec 09" } : task,
      ),
    );
    setSelectedIds(new Set());
    toast("Tasks updated", {
      description: `Moved ${count} ${count === 1 ? "issue" : "issues"} to ${status}.`,
    });
  }

  function handleBulkPriority(priority: TaskPriority) {
    const count = selectedIds.size;
    if (count === 0) return;
    setTasks((prev) =>
      prev.map((task) =>
        selectedIds.has(task.id) ? { ...task, priority, updatedAt: "Dec 09" } : task,
      ),
    );
    toast("Priority updated", {
      description: `Set ${count} ${count === 1 ? "issue" : "issues"} to ${priority}.`,
    });
  }

  function handleBulkDelete() {
    const count = selectedIds.size;
    if (count === 0) return;
    setTasks((prev) => prev.filter((task) => !selectedIds.has(task.id)));
    setSelectedIds(new Set());
    toast("Tasks removed", {
      description: `Deleted ${count} ${count === 1 ? "issue" : "issues"}.`,
    });
  }

  function clearFilters() {
    setQuery("");
    setStatusFilter("all");
    setPriorityFilter("all");
    setLabelFilter("all");
    setAssigneeFilter("all");
    setPage(1);
  }

  const rangeStart = filtered.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + PAGE_SIZE, filtered.length);

  return (
    <div className="flex min-h-[46rem] flex-col bg-background">
      {/* Top Project Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b bg-card px-4 py-3.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="grid size-8 shrink-0 place-items-center rounded-lg bg-brand font-heading font-semibold text-brand-foreground text-sm"
          >
            K
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="truncate font-semibold text-base leading-tight tracking-tight">
                Issues
              </h2>
              <span className="rounded-md bg-muted px-1.5 py-0.5 font-mono text-muted-foreground text-xs tabular-nums">
                {tasks.length}
              </span>
              <span className="hidden rounded-md bg-brand-soft px-2 py-0.5 font-mono text-[11px] text-brand-soft-foreground sm:inline-block">
                Sprint 42 · 5d left
              </span>
            </div>
            <p className="truncate font-mono text-muted-foreground text-xs tabular-nums">
              Kestrel Core · {donePoints}/{totalPoints} pts completed ({completionPct}%)
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="hidden w-40 xl:block">
            <Progress label="Cycle progress" value={completionPct} className="gap-1.5" />
          </div>

          <fieldset
            aria-label="Quick filter by teammate"
            className="hidden items-center gap-1 border-0 p-0 sm:flex"
          >
            {ASSIGNEES.map((person) => {
              const active = assigneeFilter === person.id;
              return (
                <Tooltip key={person.id}>
                  <TooltipTrigger
                    type="button"
                    aria-label={`Filter by ${person.name}`}
                    aria-pressed={active}
                    onClick={() => {
                      setAssigneeFilter((curr) => (curr === person.id ? "all" : person.id));
                      setPage(1);
                    }}
                    className={cn(
                      "rounded-full transition-transform duration-150 hover:z-10 hover:scale-105",
                      active && "z-10 ring-2 ring-brand ring-offset-2 ring-offset-card",
                    )}
                  >
                    <Avatar className="size-7 ring-2 ring-card">
                      <AvatarFallback
                        className={cn(
                          "text-[10px]",
                          active && "bg-brand-soft font-semibold text-brand-soft-foreground",
                        )}
                      >
                        {person.initials}
                      </AvatarFallback>
                    </Avatar>
                  </TooltipTrigger>
                  <TooltipContent>
                    {person.name} · {person.team}
                  </TooltipContent>
                </Tooltip>
              );
            })}
          </fieldset>

          <SegmentedControl
            aria-label="View layout"
            value={viewMode}
            onValueChange={(next) => {
              if (next === "table" || next === "board") setViewMode(next);
            }}
          >
            <SegmentedControlItem value="table" className="gap-1.5 px-2.5 text-xs">
              <TableIcon aria-hidden="true" className="size-3.5" />
              <span>Table</span>
            </SegmentedControlItem>
            <SegmentedControlItem value="board" className="gap-1.5 px-2.5 text-xs">
              <KanbanIcon aria-hidden="true" className="size-3.5" />
              <span>Board</span>
            </SegmentedControlItem>
          </SegmentedControl>

          <NewTaskDialog nextId={`KES-${nextNumber}`} onCreate={handleCreateTask} />
        </div>
      </div>

      {/* Interactive Sprint Stat Strip */}
      <div className="grid grid-cols-2 gap-3 border-b bg-background px-4 py-3 sm:px-6 lg:grid-cols-4">
        {[
          {
            id: "all",
            label: "Open issues",
            value: String(openTasks.length),
            meta: `${urgentOpenCount} urgent`,
            metaTone: urgentOpenCount > 0 ? "text-destructive" : "text-muted-foreground",
            active: statusFilter === "all" && priorityFilter === "all",
            onClick: () => {
              setStatusFilter("all");
              setPriorityFilter("all");
              setPage(1);
            },
          },
          {
            id: "In Progress",
            label: "In Progress",
            value: String(inProgressTasks.length),
            meta: `${inProgressTasks.reduce((s, t) => s + t.estimate, 0)} pts active`,
            metaTone: "text-brand",
            active: statusFilter === "In Progress",
            onClick: () => {
              setStatusFilter((s) => (s === "In Progress" ? "all" : "In Progress"));
              setPage(1);
            },
          },
          {
            id: "In Review",
            label: "In Review",
            value: String(inReviewTasks.length),
            meta: "Awaiting sign-off",
            metaTone: "text-muted-foreground",
            active: statusFilter === "In Review",
            onClick: () => {
              setStatusFilter((s) => (s === "In Review" ? "all" : "In Review"));
              setPage(1);
            },
          },
          {
            id: "Done",
            label: "Completed",
            value: String(doneTasks.length),
            meta: `${donePoints} pts shipped`,
            metaTone: "text-success-foreground",
            active: statusFilter === "Done",
            onClick: () => {
              setStatusFilter((s) => (s === "Done" ? "all" : "Done"));
              setPage(1);
            },
          },
        ].map((stat) => (
          <button
            key={stat.id}
            type="button"
            onClick={stat.onClick}
            className={cn(
              "flex flex-col justify-between gap-1 rounded-xl border bg-card px-3.5 py-2.5 text-left transition-colors duration-150 hover:border-brand/40 sm:flex-row sm:items-center sm:gap-3",
              stat.active && "border-brand/45 bg-brand-soft/30",
            )}
          >
            <div className="min-w-0">
              <p className="truncate text-muted-foreground text-xs">{stat.label}</p>
              <p className="font-heading font-semibold text-xl tracking-tight tabular-nums">
                {stat.value}
              </p>
            </div>
            <span className={cn("shrink-0 font-mono text-[11px] tabular-nums", stat.metaTone)}>
              {stat.meta}
            </span>
          </button>
        ))}
      </div>

      {/* Filter & Sort Toolbar */}
      <div className="flex flex-wrap items-center gap-2 border-b bg-background px-4 py-3 sm:px-6">
        <div className="relative w-full sm:w-64">
          <SearchIcon
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-faint"
          />
          <Input
            aria-label="Search tasks"
            placeholder="Filter by title, ID, or owner…"
            value={query}
            onValueChange={(value) => {
              setQuery(value);
              setPage(1);
            }}
            className="pl-9"
          />
        </div>

        <div className="grid w-full grid-cols-2 gap-2 sm:flex sm:w-auto sm:flex-wrap">
          <Select
            items={STATUS_FILTER_OPTIONS}
            value={statusFilter}
            onValueChange={(next) => {
              setStatusFilter(next ?? "all");
              setPage(1);
            }}
          >
            <SelectTrigger aria-label="Filter by status" className="w-full sm:w-36" />
            <SelectContent>
              {STATUS_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            items={PRIORITY_FILTER_OPTIONS}
            value={priorityFilter}
            onValueChange={(next) => {
              setPriorityFilter(next ?? "all");
              setPage(1);
            }}
          >
            <SelectTrigger aria-label="Filter by priority" className="w-full sm:w-36" />
            <SelectContent>
              {PRIORITY_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            items={LABEL_FILTER_OPTIONS}
            value={labelFilter}
            onValueChange={(next) => {
              setLabelFilter(next ?? "all");
              setPage(1);
            }}
          >
            <SelectTrigger aria-label="Filter by label" className="w-full sm:w-32" />
            <SelectContent>
              {LABEL_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select
            items={ASSIGNEE_FILTER_OPTIONS}
            value={assigneeFilter}
            onValueChange={(next) => {
              setAssigneeFilter(next ?? "all");
              setPage(1);
            }}
          >
            <SelectTrigger aria-label="Filter by assignee" className="w-full sm:w-40" />
            <SelectContent>
              {ASSIGNEE_FILTER_OPTIONS.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="ml-auto flex items-center gap-2">
          {hasFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              <XIcon aria-hidden="true" />
              <span>Reset</span>
            </Button>
          )}
          <Select
            items={[...SORT_OPTIONS]}
            value={sortBy}
            onValueChange={(next) => {
              if (next === "newest" || next === "priority" || next === "estimate") setSortBy(next);
            }}
          >
            <SelectTrigger aria-label="Sort tasks" className="w-36" />
            <SelectContent>
              {SORT_OPTIONS.map((opt) => (
                <SelectItem key={opt.value} value={opt.value}>
                  {opt.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Main Content: Table OR Kanban Board */}
      {viewMode === "table" ? (
        <div className="flex flex-1 flex-col bg-card">
          <ScrollArea label="Tasks table" className="w-full flex-1">
            <table className="w-full min-w-[74rem] table-fixed border-collapse text-sm">
              <thead className="border-b bg-muted/40 text-left text-muted-foreground text-xs">
                <tr>
                  <th scope="col" className="w-12 px-4 py-2.5">
                    <Checkbox
                      aria-label="Select all tasks on this page"
                      disabled={pageTasks.length === 0}
                      checked={allPageSelected ? true : somePageSelected ? "indeterminate" : false}
                      onCheckedChange={handleToggleAllOnPage}
                    />
                  </th>
                  <th scope="col" className="w-24 px-3 py-2.5 font-medium">
                    ID
                  </th>
                  <th scope="col" className="px-3 py-2.5 font-medium">
                    Title
                  </th>
                  <th scope="col" className="w-36 px-3 py-2.5 font-medium">
                    Status
                  </th>
                  <th scope="col" className="w-28 px-3 py-2.5 font-medium">
                    Priority
                  </th>
                  <th scope="col" className="w-44 px-3 py-2.5 font-medium">
                    Assignee
                  </th>
                  <th scope="col" className="w-20 px-3 py-2.5 text-right font-medium">
                    Est.
                  </th>
                  <th scope="col" className="w-24 px-3 py-2.5 text-right font-medium">
                    Due
                  </th>
                  <th scope="col" className="w-14 px-3 py-2.5 text-right font-medium">
                    <span className="sr-only">Actions</span>
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {pageTasks.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="px-6 py-16 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <p className="font-medium text-sm">No issues match the current filters.</p>
                        <p className="text-muted-foreground text-xs">
                          Adjust your search query or reset the active filters.
                        </p>
                        <Button variant="outline" size="sm" onClick={clearFilters}>
                          Clear filters
                        </Button>
                      </div>
                    </td>
                  </tr>
                ) : (
                  pageTasks.map((task) => {
                    const selected = selectedIds.has(task.id);
                    const StatusIcon = STATUS_META[task.status].icon;
                    const PriorityIcon = PRIORITY_META[task.priority].icon;
                    const doneSub = task.subtasks.filter((s) => s.done).length;
                    const ownerOpenCount = tasks.filter(
                      (t) => t.assignee.id === task.assignee.id && t.status !== "Done",
                    ).length;
                    return (
                      <tr
                        key={task.id}
                        data-selected={selected ? "" : undefined}
                        className={cn(
                          "transition-colors duration-150 hover:bg-accent/50",
                          selected && "bg-brand-soft/35 hover:bg-brand-soft/45",
                        )}
                      >
                        <td className="px-4 py-3">
                          <Checkbox
                            aria-label={`Select ${task.id}`}
                            checked={selected}
                            onCheckedChange={() => handleToggleRow(task.id)}
                          />
                        </td>
                        <td className="px-3 py-3">
                          <button
                            type="button"
                            onClick={() => setActiveTaskId(task.id)}
                            className="font-mono font-medium text-muted-foreground text-xs tabular-nums hover:text-brand hover:underline"
                          >
                            {task.id}
                          </button>
                        </td>
                        <td className="px-3 py-3">
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              className={cn(
                                "shrink-0 rounded-md border px-1.5 py-0.5 font-medium text-[11px]",
                                LABEL_BADGE[task.label],
                              )}
                            >
                              {task.label}
                            </span>
                            <button
                              type="button"
                              onClick={() => setActiveTaskId(task.id)}
                              className="min-w-0 flex-1 truncate text-left font-medium text-sm hover:text-brand"
                            >
                              {task.title}
                            </button>
                            <span className="hidden shrink-0 items-center gap-2 font-mono text-[11px] text-faint tabular-nums xl:inline-flex">
                              <span className="inline-flex items-center gap-0.5">
                                <ListChecksIcon aria-hidden="true" className="size-3" />
                                {doneSub}/{task.subtasks.length}
                              </span>
                              <span className="inline-flex items-center gap-0.5">
                                <MessageSquareIcon aria-hidden="true" className="size-3" />
                                {task.comments.length}
                              </span>
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3">
                          <span
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 font-medium text-xs",
                              STATUS_META[task.status].pill,
                            )}
                          >
                            <StatusIcon
                              aria-hidden="true"
                              className={cn("size-3.5 shrink-0", STATUS_META[task.status].tone)}
                            />
                            <span className="truncate">{task.status}</span>
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <span className="inline-flex items-center gap-1.5 text-xs">
                            <PriorityIcon
                              aria-hidden="true"
                              className={cn("size-3.5 shrink-0", PRIORITY_META[task.priority].tone)}
                            />
                            <span>{task.priority}</span>
                          </span>
                        </td>
                        <td className="px-3 py-3">
                          <HoverCard>
                            <HoverCardTrigger
                              href="#assignee"
                              onClick={(e) => {
                                e.preventDefault();
                                setAssigneeFilter(task.assignee.id);
                                setPage(1);
                              }}
                              className="flex min-w-0 items-center gap-2 font-normal text-muted-foreground hover:text-foreground hover:no-underline"
                            >
                              <Avatar className="size-6 ring-0">
                                <AvatarFallback className="text-[10px]">
                                  {task.assignee.initials}
                                </AvatarFallback>
                              </Avatar>
                              <span className="truncate text-xs">{task.assignee.name}</span>
                            </HoverCardTrigger>
                            <HoverCardContent align="start" className="w-64">
                              <div className="flex flex-col gap-2.5">
                                <div className="flex items-center gap-2.5">
                                  <Avatar className="size-9 ring-0">
                                    <AvatarFallback className="bg-brand-soft text-brand-soft-foreground text-xs">
                                      {task.assignee.initials}
                                    </AvatarFallback>
                                  </Avatar>
                                  <div className="min-w-0">
                                    <p className="truncate font-semibold text-sm">
                                      {task.assignee.name}
                                    </p>
                                    <p className="truncate text-muted-foreground text-xs">
                                      {task.assignee.role} · {task.assignee.team}
                                    </p>
                                  </div>
                                </div>
                                <div className="flex items-center justify-between rounded-lg border bg-background px-2.5 py-1.5 font-mono text-xs tabular-nums">
                                  <span className="text-muted-foreground">Open in Sprint 42</span>
                                  <span className="font-semibold text-foreground">
                                    {ownerOpenCount} issues
                                  </span>
                                </div>
                              </div>
                            </HoverCardContent>
                          </HoverCard>
                        </td>
                        <td className="px-3 py-3 text-right">
                          <span className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-muted-foreground tabular-nums">
                            {task.estimate} pt
                          </span>
                        </td>
                        <td className="px-3 py-3 text-right font-mono text-muted-foreground text-xs tabular-nums">
                          {task.dueDate}
                        </td>
                        <td className="px-3 py-2 text-right">
                          <Menu onAction={(value) => handleRowAction(task, value)}>
                            <MenuTrigger
                              aria-label={`Actions for ${task.id}`}
                              className={rowMenuTrigger}
                            >
                              <EllipsisIcon aria-hidden="true" />
                            </MenuTrigger>
                            <MenuContent align="end">
                              <MenuItem value="inspect">
                                <EyeIcon aria-hidden="true" />
                                Inspect details
                              </MenuItem>
                              <MenuItem
                                value="in-progress"
                                disabled={task.status === "In Progress"}
                              >
                                <PlayIcon aria-hidden="true" />
                                Start progress
                              </MenuItem>
                              <MenuItem value="done" disabled={task.status === "Done"}>
                                <CheckCircle2Icon aria-hidden="true" />
                                Mark as done
                              </MenuItem>
                              <MenuItem value="duplicate">
                                <CopyIcon aria-hidden="true" />
                                Duplicate
                              </MenuItem>
                              <MenuItem value="copy-id">
                                <CopyIcon aria-hidden="true" />
                                Copy ID
                              </MenuItem>
                              <MenuSeparator />
                              <MenuItem
                                value="delete"
                                className="text-destructive [&_svg]:text-destructive"
                              >
                                <Trash2Icon aria-hidden="true" />
                                Delete
                              </MenuItem>
                            </MenuContent>
                          </Menu>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </ScrollArea>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t bg-card px-4 py-3 sm:px-6">
            <div className="flex min-h-(--control-h) flex-wrap items-center gap-2 text-muted-foreground text-xs tabular-nums">
              {filteredSelectedCount > 0 ? (
                <>
                  <span className="font-medium text-foreground">
                    {filteredSelectedCount} of {filtered.length} selected
                  </span>
                  <Button variant="outline" size="sm" onClick={() => handleBulkStatus("Done")}>
                    Mark done
                  </Button>
                  <Menu
                    onAction={(value) => {
                      if (
                        value === "Urgent" ||
                        value === "High" ||
                        value === "Medium" ||
                        value === "Low"
                      ) {
                        handleBulkPriority(value);
                      }
                    }}
                  >
                    <MenuTrigger className={buttonStyles({ variant: "outline", size: "sm" })}>
                      Set priority
                    </MenuTrigger>
                    <MenuContent align="start">
                      {PRIORITY_OPTIONS.map((opt) => (
                        <MenuItem key={opt.value} value={opt.value}>
                          {opt.label}
                        </MenuItem>
                      ))}
                    </MenuContent>
                  </Menu>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-destructive/40 text-destructive hover:bg-destructive/10"
                    onClick={handleBulkDelete}
                  >
                    Delete
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => setSelectedIds(new Set())}>
                    Clear
                  </Button>
                </>
              ) : (
                <span>
                  Showing {rangeStart}–{rangeEnd} of {filtered.length}{" "}
                  {filtered.length === 1 ? "issue" : "issues"}
                </span>
              )}
            </div>

            <Pagination
              aria-label="Task pages"
              total={Math.max(filtered.length, 1)}
              pageSize={PAGE_SIZE}
              page={safePage}
              onPageChange={setPage}
            >
              <PaginationList>
                {({ items, page: currentPage, pageCount: totalPages }) => (
                  <>
                    <PaginationItem>
                      <PaginationPrevious />
                    </PaginationItem>
                    {items.map((item) => (
                      <PaginationItem
                        key={item}
                        className={item === currentPage ? undefined : "max-sm:hidden"}
                      >
                        {typeof item === "number" ? (
                          <PaginationLink page={item} />
                        ) : (
                          <PaginationEllipsis />
                        )}
                      </PaginationItem>
                    ))}
                    <PaginationItem
                      aria-hidden="true"
                      className="px-1 text-muted-foreground text-xs tabular-nums sm:hidden"
                    >
                      of {totalPages}
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationNext />
                    </PaginationItem>
                  </>
                )}
              </PaginationList>
            </Pagination>
          </div>
        </div>
      ) : (
        <ScrollArea label="Sprint Kanban board" className="w-full flex-1 bg-background">
          <div className="grid min-w-[74rem] grid-cols-5 gap-4 p-4 sm:p-6">
            {STATUS_OPTIONS.map((col) => {
              const colTasks = filtered.filter((t) => t.status === col.value);
              const colPoints = colTasks.reduce((sum, t) => sum + t.estimate, 0);
              const StatusIcon = STATUS_META[col.value].icon;
              return (
                <div
                  key={col.value}
                  className="flex min-h-[34rem] flex-col gap-3 rounded-xl border bg-muted/35 p-3"
                >
                  <div className="flex items-center justify-between gap-2 px-0.5">
                    <div className="flex items-center gap-1.5">
                      <StatusIcon
                        aria-hidden="true"
                        className={cn("size-3.5 shrink-0", STATUS_META[col.value].tone)}
                      />
                      <span className="font-semibold text-xs">{col.label}</span>
                      <span className="rounded bg-card px-1.5 py-0.25 font-mono text-[11px] text-muted-foreground tabular-nums">
                        {colTasks.length}
                      </span>
                    </div>
                    <span className="font-mono text-[11px] text-faint tabular-nums">
                      {colPoints} pt
                    </span>
                  </div>

                  <div className="flex flex-col gap-2.5">
                    {colTasks.length === 0 ? (
                      <div className="rounded-lg border border-dashed bg-card/50 p-4 text-center text-muted-foreground text-xs">
                        No issues
                      </div>
                    ) : (
                      colTasks.map((task) => {
                        const PriorityIcon = PRIORITY_META[task.priority].icon;
                        const doneSub = task.subtasks.filter((s) => s.done).length;
                        const pct =
                          task.subtasks.length > 0
                            ? Math.round((doneSub / task.subtasks.length) * 100)
                            : 0;
                        return (
                          <div
                            key={task.id}
                            className="flex flex-col gap-2.5 rounded-xl border bg-card p-3 shadow-xs transition-colors hover:border-brand/40"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
                                {task.id}
                              </span>
                              <div className="flex items-center gap-1">
                                <PriorityIcon
                                  aria-hidden="true"
                                  className={cn("size-3.5", PRIORITY_META[task.priority].tone)}
                                />
                                <Menu
                                  onAction={(value) => {
                                    if (value === "inspect") {
                                      setActiveTaskId(task.id);
                                      return;
                                    }
                                    if (STATUS_OPTIONS.some((o) => o.value === value)) {
                                      handleUpdateTask({
                                        ...task,
                                        status: value as TaskStatus,
                                        updatedAt: "Dec 09",
                                      });
                                      toast("Card moved", {
                                        description: `${task.id} moved to ${value}.`,
                                      });
                                    }
                                  }}
                                >
                                  <MenuTrigger
                                    aria-label={`Move ${task.id}`}
                                    className="rounded p-0.5 text-muted-foreground hover:bg-accent hover:text-foreground"
                                  >
                                    <EllipsisIcon aria-hidden="true" className="size-3.5" />
                                  </MenuTrigger>
                                  <MenuContent align="end">
                                    <MenuItem value="inspect">Inspect issue</MenuItem>
                                    <MenuSeparator />
                                    {STATUS_OPTIONS.filter((o) => o.value !== task.status).map(
                                      (opt) => (
                                        <MenuItem key={opt.value} value={opt.value}>
                                          Move to {opt.label}
                                        </MenuItem>
                                      ),
                                    )}
                                  </MenuContent>
                                </Menu>
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => setActiveTaskId(task.id)}
                              className="text-left font-medium text-xs leading-snug hover:text-brand"
                            >
                              {task.title}
                            </button>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={cn(
                                  "rounded border px-1.5 py-0.25 font-medium text-[10px]",
                                  LABEL_BADGE[task.label],
                                )}
                              >
                                {task.label}
                              </span>
                              <span className="rounded bg-muted px-1.5 py-0.25 font-mono text-[10px] text-muted-foreground tabular-nums">
                                {task.estimate} pt
                              </span>
                              <span className="ml-auto font-mono text-[10px] text-faint tabular-nums">
                                {task.dueDate}
                              </span>
                            </div>

                            {task.subtasks.length > 0 && (
                              <Progress
                                label={`Subtasks (${doneSub}/${task.subtasks.length})`}
                                value={pct}
                                className="gap-1"
                              />
                            )}

                            <div className="flex items-center justify-between border-t pt-2">
                              <div className="flex items-center gap-1.5">
                                <Avatar className="size-5 ring-0">
                                  <AvatarFallback className="text-[9px]">
                                    {task.assignee.initials}
                                  </AvatarFallback>
                                </Avatar>
                                <span className="truncate text-[11px] text-muted-foreground">
                                  {task.assignee.name.split(" ")[0]}
                                </span>
                              </div>
                              <span className="inline-flex items-center gap-0.5 font-mono text-[10px] text-faint tabular-nums">
                                <MessageSquareIcon aria-hidden="true" className="size-2.5" />
                                {task.comments.length}
                              </span>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </ScrollArea>
      )}

      <TaskDetailDialog
        task={activeTask}
        onOpenChange={(open) => {
          if (!open) setActiveTaskId(null);
        }}
        onUpdate={handleUpdateTask}
        onDelete={handleDeleteTask}
      />
    </div>
  );
}
