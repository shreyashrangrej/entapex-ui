"use client";

import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { Button, buttonStyles } from "@/components/kit/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/kit/dialog";
import { Field, FieldError, FieldLabel, Input } from "@/components/kit/input";
import { SegmentedControl, SegmentedControlItem } from "@/components/kit/segmented-control";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/kit/select";
import { Textarea } from "@/components/kit/textarea";
import {
  ASSIGNEES,
  DUE_DATE_OPTIONS,
  LABEL_OPTIONS,
  PRIORITY_OPTIONS,
  STATUS_OPTIONS,
  type TaskEstimate,
  type TaskItem,
  type TaskLabel,
  type TaskPriority,
  type TaskStatus,
} from "./data";

type NewTaskDialogProps = {
  nextId: string;
  onCreate: (task: TaskItem) => void;
};

const ASSIGNEE_SELECT_ITEMS = ASSIGNEES.map((person) => ({
  value: person.id,
  label: person.name,
}));

const ESTIMATES: readonly TaskEstimate[] = [1, 2, 3, 5, 8];

export function NewTaskDialog({ nextId, onCreate }: NewTaskDialogProps) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [titleError, setTitleError] = useState("");
  const [status, setStatus] = useState<TaskStatus>("Todo");
  const [priority, setPriority] = useState<TaskPriority>("Medium");
  const [label, setLabel] = useState<TaskLabel>("Feature");
  const [assigneeId, setAssigneeId] = useState<string>(ASSIGNEES[0].id);
  const [estimate, setEstimate] = useState<TaskEstimate>(3);
  const [dueDate, setDueDate] = useState<string>(DUE_DATE_OPTIONS[2].value);
  const [notes, setNotes] = useState("");

  function resetForm() {
    setTitle("");
    setTitleError("");
    setStatus("Todo");
    setPriority("Medium");
    setLabel("Feature");
    setAssigneeId(ASSIGNEES[0].id);
    setEstimate(3);
    setDueDate(DUE_DATE_OPTIONS[2].value);
    setNotes("");
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) {
      setTitleError("Enter a short summary for this task.");
      return;
    }

    const assignee = ASSIGNEES.find((person) => person.id === assigneeId) ?? ASSIGNEES[0];
    onCreate({
      id: nextId,
      title: trimmed,
      description:
        notes.trim() ||
        `Created in Kestrel Core · Sprint 42 and assigned to ${assignee.name} (${assignee.team}).`,
      label,
      status,
      priority,
      estimate,
      dueDate,
      assignee,
      updatedAt: "Dec 09",
      subtasks: [
        { id: `${nextId}-1`, title: "Confirm implementation scope", done: false },
        { id: `${nextId}-2`, title: "Verify in staging environment", done: false },
      ],
      comments: [
        {
          id: `${nextId}-c1`,
          author: "Nadia Benali",
          initials: "NB",
          time: "Just now",
          body: `Opened ${nextId} (${estimate} pts, due ${dueDate}).`,
        },
      ],
    });
    resetForm();
    setOpen(false);
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        setOpen(nextOpen);
        if (!nextOpen) resetForm();
      }}
    >
      <DialogTrigger className={buttonStyles()}>
        <PlusIcon aria-hidden="true" />
        <span>New task</span>
      </DialogTrigger>
      <DialogContent className="w-[min(34rem,calc(100%-2rem))]">
        <div className="flex flex-col gap-1.5">
          <DialogTitle>New task</DialogTitle>
          <DialogDescription>
            Create issue <span className="font-mono text-foreground">{nextId}</span> in Kestrel Core
            · Sprint 42.
          </DialogDescription>
        </div>

        <form noValidate onSubmit={handleSubmit} className="flex flex-col gap-4">
          <Field name="task-title" invalid={titleError ? true : undefined}>
            <FieldLabel>Title</FieldLabel>
            <Input
              placeholder="e.g. Validate webhook payload signature before parsing"
              value={title}
              onValueChange={(value) => {
                setTitle(value);
                if (titleError) setTitleError("");
              }}
            />
            {titleError && <FieldError match>{titleError}</FieldError>}
          </Field>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="task-status">
              <FieldLabel>Status</FieldLabel>
              <Select
                items={[...STATUS_OPTIONS]}
                value={status}
                onValueChange={(next) => {
                  if (next) setStatus(next as TaskStatus);
                }}
              >
                <SelectTrigger />
                <SelectContent>
                  {STATUS_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field name="task-priority">
              <FieldLabel>Priority</FieldLabel>
              <Select
                items={[...PRIORITY_OPTIONS]}
                value={priority}
                onValueChange={(next) => {
                  if (next) setPriority(next as TaskPriority);
                }}
              >
                <SelectTrigger />
                <SelectContent>
                  {PRIORITY_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Field name="task-label">
              <FieldLabel>Label</FieldLabel>
              <Select
                items={[...LABEL_OPTIONS]}
                value={label}
                onValueChange={(next) => {
                  if (next) setLabel(next as TaskLabel);
                }}
              >
                <SelectTrigger />
                <SelectContent>
                  {LABEL_OPTIONS.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>

            <Field name="task-assignee">
              <FieldLabel>Assignee</FieldLabel>
              <Select
                items={ASSIGNEE_SELECT_ITEMS}
                value={assigneeId}
                onValueChange={(next) => {
                  if (next) setAssigneeId(next);
                }}
              >
                <SelectTrigger />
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

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-1.5">
              <span className="font-medium text-sm">Estimate (points)</span>
              <SegmentedControl
                aria-label="Story point estimate"
                value={String(estimate)}
                onValueChange={(next) => {
                  const num = Number(next) as TaskEstimate;
                  if (ESTIMATES.includes(num)) setEstimate(num);
                }}
              >
                {ESTIMATES.map((pt) => (
                  <SegmentedControlItem
                    key={pt}
                    value={String(pt)}
                    className="flex-1 justify-center"
                  >
                    {pt}
                  </SegmentedControlItem>
                ))}
              </SegmentedControl>
            </div>

            <Field name="task-due">
              <FieldLabel>Target due date</FieldLabel>
              <Select
                items={DUE_DATE_OPTIONS}
                value={dueDate}
                onValueChange={(next) => {
                  if (next) setDueDate(next);
                }}
              >
                <SelectTrigger />
                <SelectContent>
                  {DUE_DATE_OPTIONS.map((opt) => (
                    <SelectItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <Field name="task-notes">
            <FieldLabel>Description (optional)</FieldLabel>
            <Textarea
              placeholder="Acceptance criteria, reproduction steps, or rollout notes…"
              value={notes}
              onValueChange={setNotes}
            />
          </Field>

          <div className="flex justify-end gap-2 pt-1">
            <DialogClose className={buttonStyles({ variant: "outline" })}>Cancel</DialogClose>
            <Button type="submit">Create task</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
