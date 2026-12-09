"use client";

import {
  CalendarIcon,
  CheckIcon,
  CopyIcon,
  MessageSquareIcon,
  PlusIcon,
  SendIcon,
  Trash2Icon,
} from "lucide-react";
import { useState } from "react";
import { Button, buttonStyles } from "@/components/kit/button";
import { Checkbox } from "@/components/kit/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/kit/dialog";
import { Field, FieldLabel, Input } from "@/components/kit/input";
import { Progress } from "@/components/kit/progress";
import { SegmentedControl, SegmentedControlItem } from "@/components/kit/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/kit/select";
import { Separator } from "@/components/kit/separator";
import { Textarea } from "@/components/kit/textarea";
import {
  Timeline,
  TimelineConnector,
  TimelineDescription,
  TimelineItem,
  TimelineMarker,
  TimelineTime,
  TimelineTitle,
} from "@/components/kit/timeline";
import { toast } from "@/components/kit/toast";
import { cn } from "@/lib/utils";
import {
  ASSIGNEES,
  LABEL_OPTIONS,
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
  type TaskEstimate,
  type TaskItem,
  type TaskLabel,
  type TaskPriority,
  type TaskStatus,
} from "./data";

const ASSIGNEE_SELECT_ITEMS = ASSIGNEES.map((p) => ({ value: p.id, label: p.name }));
const ESTIMATES: readonly TaskEstimate[] = [1, 2, 3, 5, 8];

const LABEL_BADGE: Record<TaskLabel, string> = {
  Bug: "border-destructive/30 bg-destructive/10 text-destructive",
  Feature: "border-brand/25 bg-brand-soft text-brand-soft-foreground",
  Infra: "border-border bg-muted text-muted-foreground",
  Docs: "border-border bg-background text-muted-foreground",
};

type TaskDetailDialogProps = {
  task: TaskItem | null;
  onOpenChange: (open: boolean) => void;
  onUpdate: (updated: TaskItem) => void;
  onDelete: (id: string) => void;
};

export function TaskDetailDialog({
  task,
  onOpenChange,
  onUpdate,
  onDelete,
}: TaskDetailDialogProps) {
  const [newSubtask, setNewSubtask] = useState("");
  const [commentBody, setCommentBody] = useState("");

  const completedSubtasks = task ? task.subtasks.filter((s) => s.done).length : 0;
  const subtaskPct =
    task && task.subtasks.length > 0
      ? Math.round((completedSubtasks / task.subtasks.length) * 100)
      : 0;

  function handleToggleSubtask(subtaskId: string) {
    if (!task) return;
    onUpdate({
      ...task,
      updatedAt: "Dec 09",
      subtasks: task.subtasks.map((st) => (st.id === subtaskId ? { ...st, done: !st.done } : st)),
    });
  }

  function handleAddSubtask(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!task) return;
    const text = newSubtask.trim();
    if (!text) return;
    onUpdate({
      ...task,
      updatedAt: "Dec 09",
      subtasks: [...task.subtasks, { id: `st-${Date.now()}`, title: text, done: false }],
    });
    setNewSubtask("");
  }

  function handleAddComment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!task) return;
    const text = commentBody.trim();
    if (!text) return;
    onUpdate({
      ...task,
      updatedAt: "Dec 09",
      comments: [
        ...task.comments,
        {
          id: `c-${Date.now()}`,
          author: "Nadia Benali",
          initials: "NB",
          time: "Just now",
          body: text,
        },
      ],
    });
    setCommentBody("");
    toast("Comment posted", { description: `Added note to ${task.id}.` });
  }

  return (
    <Dialog open={task !== null} onOpenChange={onOpenChange}>
      <DialogContent className="w-[min(44rem,calc(100%-2rem))]">
        {task && (
          <>
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() =>
                    toast("ID copied", { description: `${task.id} copied to clipboard.` })
                  }
                  className="inline-flex items-center gap-1 rounded-md border bg-background px-2 py-0.5 font-mono text-foreground hover:border-brand/40"
                >
                  <span>{task.id}</span>
                  <CopyIcon aria-hidden="true" className="size-3 text-muted-foreground" />
                </button>
                <span
                  className={cn(
                    "rounded-md border px-2 py-0.5 font-medium text-xs",
                    LABEL_BADGE[task.label],
                  )}
                >
                  {task.label}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-muted-foreground">
                  <CalendarIcon aria-hidden="true" className="size-3" />
                  Due {task.dueDate}
                </span>
                <span className="ml-auto font-mono text-muted-foreground tabular-nums">
                  {task.estimate} pts
                </span>
              </div>
              <DialogTitle className="text-xl leading-snug">{task.title}</DialogTitle>
              <DialogDescription className="leading-relaxed">{task.description}</DialogDescription>
            </div>

            <div className="grid gap-3 rounded-xl border bg-background p-3.5 sm:grid-cols-2 lg:grid-cols-4">
              <Field name="detail-status">
                <FieldLabel className="text-xs">Status</FieldLabel>
                <Select
                  items={[...STATUS_OPTIONS]}
                  value={task.status}
                  onValueChange={(next) => {
                    if (next)
                      onUpdate({ ...task, status: next as TaskStatus, updatedAt: "Dec 09" });
                  }}
                >
                  <SelectTrigger className="h-8 text-xs" />
                  <SelectContent>
                    {STATUS_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field name="detail-priority">
                <FieldLabel className="text-xs">Priority</FieldLabel>
                <Select
                  items={[...PRIORITY_OPTIONS]}
                  value={task.priority}
                  onValueChange={(next) => {
                    if (next)
                      onUpdate({ ...task, priority: next as TaskPriority, updatedAt: "Dec 09" });
                  }}
                >
                  <SelectTrigger className="h-8 text-xs" />
                  <SelectContent>
                    {PRIORITY_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field name="detail-label">
                <FieldLabel className="text-xs">Label</FieldLabel>
                <Select
                  items={[...LABEL_OPTIONS]}
                  value={task.label}
                  onValueChange={(next) => {
                    if (next) onUpdate({ ...task, label: next as TaskLabel, updatedAt: "Dec 09" });
                  }}
                >
                  <SelectTrigger className="h-8 text-xs" />
                  <SelectContent>
                    {LABEL_OPTIONS.map((opt) => (
                      <SelectItem key={opt.value} value={opt.value}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>

              <Field name="detail-assignee">
                <FieldLabel className="text-xs">Assignee</FieldLabel>
                <Select
                  items={ASSIGNEE_SELECT_ITEMS}
                  value={task.assignee.id}
                  onValueChange={(next) => {
                    const person = ASSIGNEES.find((p) => p.id === next);
                    if (person) onUpdate({ ...task, assignee: person, updatedAt: "Dec 09" });
                  }}
                >
                  <SelectTrigger className="h-8 text-xs" />
                  <SelectContent>
                    {ASSIGNEES.map((person) => (
                      <SelectItem key={person.id} value={person.id}>
                        {person.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </Field>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium text-muted-foreground">Story points</span>
              <SegmentedControl
                aria-label="Update estimate"
                value={String(task.estimate)}
                onValueChange={(next) => {
                  const pt = Number(next) as TaskEstimate;
                  if (ESTIMATES.includes(pt)) {
                    onUpdate({ ...task, estimate: pt, updatedAt: "Dec 09" });
                  }
                }}
              >
                {ESTIMATES.map((pt) => (
                  <SegmentedControlItem
                    key={pt}
                    value={String(pt)}
                    className="whitespace-nowrap px-2.5 text-xs"
                  >
                    {pt} pt
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>

            <Separator />

            <div className="flex flex-col gap-3">
              <Progress
                label={`Subtasks (${completedSubtasks} of ${task.subtasks.length})`}
                value={subtaskPct}
              />
              <div className="flex flex-col gap-2">
                {task.subtasks.map((st) => (
                  <label
                    key={st.id}
                    className="flex cursor-pointer items-center gap-2.5 rounded-lg border bg-background px-3 py-2 text-sm transition-colors hover:bg-accent/40"
                  >
                    <Checkbox
                      checked={st.done}
                      onCheckedChange={() => handleToggleSubtask(st.id)}
                    />
                    <span className={cn(st.done && "text-muted-foreground line-through")}>
                      {st.title}
                    </span>
                  </label>
                ))}
              </div>
              <form onSubmit={handleAddSubtask} className="flex items-center gap-2">
                <Input
                  aria-label="Add subtask"
                  placeholder="Add a subtask…"
                  value={newSubtask}
                  onValueChange={setNewSubtask}
                  className="h-8 text-xs"
                />
                <Button type="submit" variant="outline" size="sm" disabled={!newSubtask.trim()}>
                  <PlusIcon aria-hidden="true" />
                  <span>Add</span>
                </Button>
              </form>
            </div>

            <Separator />

            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-1.5 font-semibold text-xs">
                <MessageSquareIcon aria-hidden="true" className="size-3.5 text-brand" />
                <span>Activity &amp; comments ({task.comments.length})</span>
              </div>
              <Timeline aria-label={`Comments on ${task.id}`}>
                {task.comments.map((comment) => (
                  <TimelineItem key={comment.id} status="complete" className="pb-4 last:pb-0">
                    <TimelineMarker>
                      <CheckIcon aria-hidden="true" />
                    </TimelineMarker>
                    <TimelineConnector />
                    <TimelineTitle>{comment.author}</TimelineTitle>
                    <TimelineTime>{comment.time}</TimelineTime>
                    <TimelineDescription className="text-xs">{comment.body}</TimelineDescription>
                  </TimelineItem>
                ))}
              </Timeline>

              <form onSubmit={handleAddComment} className="flex flex-col gap-2">
                <Textarea
                  aria-label="Write a comment"
                  placeholder="Add an update or rollout note…"
                  value={commentBody}
                  onValueChange={setCommentBody}
                  className="min-h-16"
                />
                <div className="flex items-center justify-between gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    className="border-destructive/40 text-destructive hover:bg-destructive/10"
                    onClick={() => {
                      onDelete(task.id);
                      onOpenChange(false);
                    }}
                  >
                    <Trash2Icon aria-hidden="true" />
                    <span>Delete issue</span>
                  </Button>
                  <div className="flex items-center gap-2">
                    <DialogClose className={buttonStyles({ variant: "ghost", size: "sm" })}>
                      Close
                    </DialogClose>
                    <Button type="submit" size="sm" disabled={!commentBody.trim()}>
                      <SendIcon aria-hidden="true" />
                      <span>Comment</span>
                    </Button>
                  </div>
                </div>
              </form>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
