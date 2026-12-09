"use client";

import { CheckIcon, CopyIcon } from "lucide-react";
import { useState } from "react";
import { buttonStyles } from "@/components/kit/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/kit/tooltip";
import { cn } from "@/lib/utils";

/** An icon button that copies text, with a tooltip that confirms it. */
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
    <Tooltip>
      <TooltipTrigger
        aria-label={copied ? "Copied" : label}
        className={buttonStyles({
          variant: "ghost",
          size: "icon",
          className: cn("size-8 text-muted-foreground hover:text-foreground", className),
        })}
        onClick={() => {
          // shortcut: no message when the clipboard is blocked (insecure origin), the button just stays as is.
          navigator.clipboard
            ?.writeText(text)
            .then(() => {
              setCopied(true);
              setTimeout(() => setCopied(false), 1500);
            })
            .catch(() => {});
        }}
      >
        {copied ? (
          <CheckIcon
            aria-hidden="true"
            className="zoom-in-50 animate-in text-brand duration-200 ease-spring"
          />
        ) : (
          <CopyIcon aria-hidden="true" className="fade-in animate-in duration-150" />
        )}
      </TooltipTrigger>
      <TooltipContent>{copied ? "Copied" : "Copy"}</TooltipContent>
    </Tooltip>
  );
}
