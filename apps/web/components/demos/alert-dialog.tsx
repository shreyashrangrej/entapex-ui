import {
  AlertDialog,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/kit/alert-dialog";
import { buttonStyles } from "@/components/kit/button";

export function AlertDialogDemo() {
  return (
    <AlertDialog>
      <AlertDialogTrigger className={buttonStyles({ variant: "outline" })}>
        Delete project
      </AlertDialogTrigger>
      <AlertDialogContent>
        <div className="flex flex-col gap-2">
          <AlertDialogTitle>Delete acme/storefront?</AlertDialogTitle>
          <AlertDialogDescription>
            Its deployments, domains and logs go with it. This can't be undone.
          </AlertDialogDescription>
        </div>
        <div className="flex justify-end gap-2">
          <AlertDialogClose className={buttonStyles({ variant: "outline" })}>
            Keep it
          </AlertDialogClose>
          <AlertDialogClose
            className={buttonStyles({
              className: "bg-destructive text-white hover:bg-destructive/90",
            })}
          >
            Delete
          </AlertDialogClose>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
