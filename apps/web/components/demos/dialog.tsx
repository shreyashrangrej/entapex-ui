import { buttonStyles } from "@/components/kit/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/kit/dialog";

export function DialogDemo() {
  return (
    <Dialog>
      <DialogTrigger className={buttonStyles()}>Publish release</DialogTrigger>
      <DialogContent>
        <div className="flex flex-col gap-2">
          <DialogTitle>Publish v2.0?</DialogTitle>
          <DialogDescription>
            Everyone following the project gets a notification, and the release notes go live.
          </DialogDescription>
        </div>
        <div className="flex justify-end gap-2">
          <DialogClose className={buttonStyles({ variant: "outline" })}>Cancel</DialogClose>
          <DialogClose className={buttonStyles()}>Publish</DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
