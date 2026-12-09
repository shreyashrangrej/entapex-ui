"use client";

import { AtSignIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/kit/button";
import { Field, FieldDescription, FieldLabel } from "@/components/kit/input";
import {
  createTokenInputController,
  TokenInput,
  TokenInputEditor,
  TokenInputToken,
  TokenInputTokenRemove,
  type TokenInputValue,
} from "@/components/kit/token-input";

const people = [
  { value: "hollis", label: "Hollis Grant" },
  { value: "kofi", label: "Kofi Mensah" },
  { value: "wren", label: "Wren Takahashi" },
];

const draft: TokenInputValue = [
  "Thanks ",
  { type: "mention", value: "ines", label: "Inès Moreau" },
  ", the launch checklist looks good. Can you loop in design before Friday?",
];

export function TokenInputDemo() {
  const [message] = useState(createTokenInputController);

  return (
    <Field className="max-w-96">
      <FieldLabel>Reply</FieldLabel>
      <TokenInput
        controller={message}
        defaultValue={draft}
        renderToken={(token) => (
          <TokenInputToken>
            <AtSignIcon aria-hidden="true" />
            {token.label}
            <TokenInputTokenRemove />
          </TokenInputToken>
        )}
      >
        <TokenInputEditor placeholder="Write a reply…" />
      </TokenInput>
      <div className="flex flex-wrap items-center gap-1.5">
        <span className="me-1 text-muted-foreground text-xs">Mention</span>
        {people.map((person) => (
          <Button
            key={person.value}
            variant="outline"
            size="sm"
            // Keep the caret in the editor, so the mention lands where it was.
            onMouseDown={(event) => event.preventDefault()}
            onClick={() => message.insert([{ type: "mention", ...person }, " "])}
          >
            {person.label.split(" ")[0]}
          </Button>
        ))}
      </div>
      <FieldDescription>Backspace removes a mention in one go.</FieldDescription>
    </Field>
  );
}
