import { CommandDemo } from "@/components/demos/command";
import { MenubarDemo } from "@/components/demos/menubar";
import { NavigationMenuDemo } from "@/components/demos/navigation-menu";
import { PaginationDemo } from "@/components/demos/pagination";
import { ToolbarDemo } from "@/components/demos/toolbar";
import { TreeDemo } from "@/components/demos/tree";
import { TriggerMenuDemo } from "@/components/demos/trigger-menu";
import type { LibraryComponent } from "@/lib/registry";

/** Batch C of the library. Each entry's demo lives in components/demos/<slug>.tsx. */
export const batchC: LibraryComponent[] = [
  // Actions
  {
    slug: "menubar",
    name: "Menubar",
    category: "Actions",
    entry: "menubar",
    description: "A row of menus with one tab stop, like an app's File and Edit menus.",
    Demo: MenubarDemo,
  },
  {
    slug: "toolbar",
    name: "Toolbar",
    category: "Actions",
    entry: "toolbar",
    description: "Groups buttons, toggles and menus behind one tab stop, moved with arrow keys.",
    Demo: ToolbarDemo,
  },
  {
    slug: "command",
    name: "Command",
    category: "Actions",
    entry: "command",
    description: "A search field over a list of commands that narrows as you type.",
    Demo: CommandDemo,
  },
  {
    slug: "trigger-menu",
    name: "Trigger Menu",
    category: "Actions",
    entry: "trigger-menu",
    description: "Suggests what to insert when you type a character like @ or /.",
    Demo: TriggerMenuDemo,
  },
  // Navigation
  {
    slug: "navigation-menu",
    name: "Navigation Menu",
    category: "Navigation",
    entry: "navigation-menu",
    description: "Site links grouped into panels that slide and resize as you move between them.",
    Demo: NavigationMenuDemo,
  },
  {
    slug: "pagination",
    name: "Pagination",
    category: "Navigation",
    entry: "pagination",
    description: "Steps through pages of results, with gaps where the range is long.",
    Demo: PaginationDemo,
  },
  {
    slug: "tree",
    name: "Tree",
    category: "Navigation",
    entry: "tree",
    description: "A hierarchy, like files in folders, with branches that open and close.",
    Demo: TreeDemo,
  },
];
