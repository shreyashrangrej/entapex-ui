import { ArchiveIcon, CopyIcon, PencilIcon, Trash2Icon } from "lucide-react";
import { buttonStyles } from "@/components/kit/button";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuShortcut,
  MenuTrigger,
} from "@/components/kit/menu";

export function MenuDemo() {
  return (
    <Menu>
      <MenuTrigger className={buttonStyles({ variant: "outline" })}>Options</MenuTrigger>
      <MenuContent>
        <MenuItem value="edit">
          <PencilIcon aria-hidden="true" />
          Edit
          <MenuShortcut>⌘E</MenuShortcut>
        </MenuItem>
        <MenuItem value="duplicate">
          <CopyIcon aria-hidden="true" />
          Duplicate
          <MenuShortcut>⌘D</MenuShortcut>
        </MenuItem>
        <MenuItem value="archive">
          <ArchiveIcon aria-hidden="true" />
          Archive
        </MenuItem>
        <MenuSeparator />
        <MenuItem value="delete" className="text-destructive [&_svg]:text-destructive">
          <Trash2Icon aria-hidden="true" />
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
