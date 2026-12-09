import { BoldIcon, ItalicIcon, UnderlineIcon } from "lucide-react";
import { buttonStyles } from "@/components/kit/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/kit/tooltip";

const tools = [
  { label: "Bold", Icon: BoldIcon },
  { label: "Italic", Icon: ItalicIcon },
  { label: "Underline", Icon: UnderlineIcon },
];

export function TooltipDemo() {
  return (
    <div className="flex gap-1 rounded-xl border bg-card p-1 shadow-xs">
      {tools.map(({ label, Icon }) => (
        <Tooltip key={label}>
          <TooltipTrigger
            aria-label={label}
            className={buttonStyles({ variant: "ghost", size: "icon" })}
          >
            <Icon aria-hidden="true" />
          </TooltipTrigger>
          <TooltipContent>{label}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  );
}
