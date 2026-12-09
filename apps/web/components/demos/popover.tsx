import { buttonStyles } from "@/components/kit/button";
import {
  Popover,
  PopoverClose,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/kit/popover";

export function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger className={buttonStyles({ variant: "outline" })}>What's new</PopoverTrigger>
      <PopoverContent>
        <PopoverTitle>Threads and reactions</PopoverTitle>
        <PopoverDescription>
          Reply to a comment in place, or react with an emoji.
        </PopoverDescription>
        <PopoverClose className={buttonStyles({ size: "sm", className: "mt-2 self-end" })}>
          Got it
        </PopoverClose>
      </PopoverContent>
    </Popover>
  );
}
