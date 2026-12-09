"use client";

import type { TriggerMenuDataItem } from "@ui-sdk/react/trigger-menu";
import { Field, FieldDescription, FieldLabel } from "@/components/kit/input";
import {
  TriggerMenu,
  TriggerMenuContent,
  TriggerMenuEmpty,
  TriggerMenuInput,
  TriggerMenuItem,
  TriggerMenuItemIcon,
  TriggerMenuList,
  TriggerMenuStatus,
} from "@/components/kit/trigger-menu";

const people = [
  { value: "maya", label: "Maya Chen", role: "Design" },
  { value: "omar", label: "Omar Haddad", role: "Engineering" },
  { value: "priya", label: "Priya Raman", role: "Product" },
  { value: "lucas", label: "Lucas Silva", role: "Support" },
  { value: "ana", label: "Ana Kowalski", role: "Engineering" },
];
const roles = new Map(people.map((person) => [person.value, person.role]));

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("");
}

export function TriggerMenuDemo() {
  return (
    <TriggerMenu triggers={[{ char: "@", items: people }]}>
      <Field className="max-w-80">
        <FieldLabel>Comment</FieldLabel>
        <TriggerMenuInput placeholder="Type @ to mention a teammate…" />
        <FieldDescription>Arrow keys pick a name, Enter inserts it.</FieldDescription>
      </Field>
      <TriggerMenuStatus className="sr-only" />
      <TriggerMenuContent>
        <TriggerMenuEmpty>No one by that name</TriggerMenuEmpty>
        <TriggerMenuList>
          {(state) =>
            (state.items as TriggerMenuDataItem[]).map((item) => (
              <TriggerMenuItem key={item.value} value={item.value} label={item.label}>
                <TriggerMenuItemIcon className="flex size-6 shrink-0 items-center justify-center rounded-full bg-brand-soft font-semibold text-[10px] text-brand-soft-foreground">
                  {initials(item.label)}
                </TriggerMenuItemIcon>
                {item.label}
                <span className="ml-auto text-muted-foreground text-xs">
                  {roles.get(item.value)}
                </span>
              </TriggerMenuItem>
            ))
          }
        </TriggerMenuList>
      </TriggerMenuContent>
    </TriggerMenu>
  );
}
