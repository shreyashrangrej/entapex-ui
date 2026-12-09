import {
  FilePlusIcon,
  FolderKanbanIcon,
  LayoutDashboardIcon,
  MoonIcon,
  SettingsIcon,
  UserPlusIcon,
} from "lucide-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandItemIcon,
  CommandItemText,
  CommandList,
  CommandShortcut,
} from "@/components/kit/command";

const groups = [
  {
    label: "Go to",
    items: [
      { value: "dashboard", label: "Dashboard", Icon: LayoutDashboardIcon },
      { value: "projects", label: "Projects", Icon: FolderKanbanIcon },
      { value: "settings", label: "Settings", Icon: SettingsIcon, shortcut: "mod+," },
    ],
  },
  {
    label: "Actions",
    items: [
      { value: "new-project", label: "New project", Icon: FilePlusIcon, shortcut: "mod+shift+n" },
      { value: "invite", label: "Invite teammate", Icon: UserPlusIcon, shortcut: "mod+i" },
      { value: "theme", label: "Switch theme", Icon: MoonIcon, shortcut: "mod+shift+l" },
    ],
  },
];

export function CommandDemo() {
  return (
    <Command className="max-w-sm">
      <CommandInput aria-label="Search commands" placeholder="Type a command or search…" />
      <CommandEmpty>No commands found.</CommandEmpty>
      <CommandList>
        {groups.map((group) => (
          <CommandGroup key={group.label}>
            <CommandGroupLabel>{group.label}</CommandGroupLabel>
            {group.items.map(({ value, label, Icon, shortcut }) => (
              <CommandItem key={value} value={value}>
                <CommandItemIcon>
                  <Icon />
                </CommandItemIcon>
                <CommandItemText>{label}</CommandItemText>
                {/* Shown only: a command's own `shortcut` would also run it from anywhere on the page. */}
                {shortcut && <CommandShortcut shortcut={shortcut} />}
              </CommandItem>
            ))}
          </CommandGroup>
        ))}
      </CommandList>
    </Command>
  );
}
