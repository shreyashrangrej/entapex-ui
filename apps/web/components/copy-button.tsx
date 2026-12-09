"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/kit/button";
import { cn } from "@/lib/utils";

export function CopyButton({
  text,
  label,
  className,
}: {
  text: string;
  label: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={copied ? "Copied" : label}
      className={cn("text-muted-foreground hover:text-foreground", className)}
      onClick={() => {
        // shortcut: no message when the clipboard is blocked (insecure origin), the button just stays as is.
        navigator.clipboard.writeText(text).then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 1500);
        });
      }}
    >
      {copied ? (
        <CheckIcon
          aria-hidden="true"
          className="animate-in zoom-in-50 text-brand duration-200 ease-spring"
        />
      ) : (
        <CopyIcon aria-hidden="true" className="animate-in fade-in duration-150" />
      )}
    </Button>
  );
}
