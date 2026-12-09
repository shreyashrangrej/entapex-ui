import {
  AlignCenterIcon,
  AlignLeftIcon,
  AlignRightIcon,
  BoldIcon,
  ChevronDownIcon,
  CodeIcon,
  ImageIcon,
  ItalicIcon,
  LinkIcon,
  PlusIcon,
  TableIcon,
  UnderlineIcon,
} from "lucide-react";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/kit/menu";
import { Toggle, ToggleGroup } from "@/components/kit/toggle-group";
import { Toolbar, ToolbarButton, ToolbarSeparator } from "@/components/kit/toolbar";

const marks = [
  { label: "Bold", Icon: BoldIcon },
  { label: "Italic", Icon: ItalicIcon },
  { label: "Underline", Icon: UnderlineIcon },
];

const alignments = [
  { value: "left", label: "Align left", Icon: AlignLeftIcon },
  { value: "center", label: "Align center", Icon: AlignCenterIcon },
  { value: "right", label: "Align right", Icon: AlignRightIcon },
];

const inserts = [
  { value: "link", label: "Link", Icon: LinkIcon },
  { value: "image", label: "Image", Icon: ImageIcon },
  { value: "table", label: "Table", Icon: TableIcon },
  { value: "code", label: "Code block", Icon: CodeIcon },
];

export function ToolbarDemo() {
  return (
    <Toolbar aria-label="Formatting">
      {marks.map(({ label, Icon }) => (
        <Toggle key={label} aria-label={label}>
          <Icon aria-hidden="true" />
        </Toggle>
      ))}
      <ToolbarSeparator />
      {/* Inside a toolbar the group drops its own frame. */}
      <ToggleGroup
        aria-label="Alignment"
        defaultValue={["left"]}
        deselectable={false}
        className="gap-1 border-0 bg-transparent p-0 shadow-none"
      >
        {alignments.map(({ value, label, Icon }) => (
          <Toggle key={value} value={value} aria-label={label}>
            <Icon aria-hidden="true" />
          </Toggle>
        ))}
      </ToggleGroup>
      {/* Phones wrap the menu onto its own row, where a line before it would dangle. */}
      <ToolbarSeparator className="max-sm:hidden" />
      <Menu>
        <ToolbarButton render={<MenuTrigger />} className="gap-1">
          <PlusIcon aria-hidden="true" />
          Insert
          <ChevronDownIcon aria-hidden="true" />
        </ToolbarButton>
        <MenuContent>
          {inserts.map(({ value, label, Icon }) => (
            <MenuItem key={value} value={value}>
              <Icon aria-hidden="true" />
              {label}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </Toolbar>
  );
}
