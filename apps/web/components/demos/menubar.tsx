import { Menu, MenuContent, MenuItem, MenuSeparator, MenuShortcut } from "@/components/kit/menu";
import { Menubar, MenubarTrigger } from "@/components/kit/menubar";

type Entry = { value: string; label: string; shortcut?: string } | "separator";

const menus: { label: string; items: Entry[] }[] = [
  {
    label: "File",
    items: [
      { value: "new", label: "New file", shortcut: "⌘N" },
      { value: "open", label: "Open…", shortcut: "⌘O" },
      { value: "save", label: "Save", shortcut: "⌘S" },
      "separator",
      { value: "close", label: "Close window", shortcut: "⇧⌘W" },
    ],
  },
  {
    label: "Edit",
    items: [
      { value: "undo", label: "Undo", shortcut: "⌘Z" },
      { value: "redo", label: "Redo", shortcut: "⇧⌘Z" },
      "separator",
      { value: "find", label: "Find", shortcut: "⌘F" },
      { value: "replace", label: "Replace", shortcut: "⌥⌘F" },
    ],
  },
  {
    label: "View",
    items: [
      { value: "palette", label: "Command palette", shortcut: "⇧⌘P" },
      { value: "sidebar", label: "Toggle sidebar", shortcut: "⌘B" },
      "separator",
      { value: "zoom-in", label: "Zoom in", shortcut: "⌘+" },
      { value: "zoom-out", label: "Zoom out", shortcut: "⌘−" },
    ],
  },
  {
    label: "Help",
    items: [
      { value: "docs", label: "Documentation" },
      { value: "shortcuts", label: "Keyboard shortcuts", shortcut: "⌘/" },
    ],
  },
];

export function MenubarDemo() {
  return (
    <Menubar aria-label="Editor">
      {menus.map((menu) => (
        <Menu key={menu.label}>
          <MenubarTrigger>{menu.label}</MenubarTrigger>
          <MenuContent>
            {menu.items.map((item, index) =>
              item === "separator" ? (
                // biome-ignore lint/suspicious/noArrayIndexKey: separators have nothing else to key on
                <MenuSeparator key={index} />
              ) : (
                <MenuItem key={item.value} value={item.value}>
                  {item.label}
                  {item.shortcut && <MenuShortcut>{item.shortcut}</MenuShortcut>}
                </MenuItem>
              ),
            )}
          </MenuContent>
        </Menu>
      ))}
    </Menubar>
  );
}
