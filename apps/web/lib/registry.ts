import type { ComponentType } from "react";
import { AccordionDemo } from "@/components/demos/accordion";
import { AlertDialogDemo } from "@/components/demos/alert-dialog";
import { AvatarDemo } from "@/components/demos/avatar";
import { ButtonDemo } from "@/components/demos/button";
import { CheckboxDemo } from "@/components/demos/checkbox";
import { DialogDemo } from "@/components/demos/dialog";
import { DrawerDemo } from "@/components/demos/drawer";
import { HoverCardDemo } from "@/components/demos/hover-card";
import { InputDemo } from "@/components/demos/input";
import { MenuDemo } from "@/components/demos/menu";
import { PopoverDemo } from "@/components/demos/popover";
import { ProgressDemo } from "@/components/demos/progress";
import { RadioGroupDemo } from "@/components/demos/radio-group";
import { ScrollAreaDemo } from "@/components/demos/scroll-area";
import { SegmentedControlDemo } from "@/components/demos/segmented-control";
import { SelectDemo } from "@/components/demos/select";
import { SliderDemo } from "@/components/demos/slider";
import { SwitchDemo } from "@/components/demos/switch";
import { TabsDemo } from "@/components/demos/tabs";
import { TextareaDemo } from "@/components/demos/textarea";
import { ToastDemo } from "@/components/demos/toast";
import { ToggleGroupDemo } from "@/components/demos/toggle-group";
import { TooltipDemo } from "@/components/demos/tooltip";
import { batchA } from "@/lib/registry-batches/a";
import { batchB } from "@/lib/registry-batches/b";
import { batchC } from "@/lib/registry-batches/c";
import { batchD } from "@/lib/registry-batches/d";

export const CATEGORIES = [
  "Actions",
  "Forms",
  "Pickers",
  "Overlays",
  "Navigation",
  "Display",
  "Layout",
  "Utilities",
] as const;
export type Category = (typeof CATEGORIES)[number];

/**
 * Every library component. `slug` names its files in components/kit and components/demos;
 * `entry` is the ui-sdk module it builds on.
 */
export type LibraryComponent = {
  slug: string;
  name: string;
  category: Category;
  entry: string;
  description: string;
  Demo: ComponentType;
};

export const library: LibraryComponent[] = [
  // Actions
  {
    slug: "button",
    name: "Button",
    category: "Actions",
    entry: "button",
    description: "Runs an action, and shows a spinner while the action's promise runs.",
    Demo: ButtonDemo,
  },
  {
    slug: "toggle-group",
    name: "Toggle Group",
    category: "Actions",
    entry: "toggle",
    description: "Buttons that stay pressed, alone or as a set that allows one or many.",
    Demo: ToggleGroupDemo,
  },
  {
    slug: "segmented-control",
    name: "Segmented Control",
    category: "Actions",
    entry: "segmented-control",
    description: "Picks one option from a few, with a thumb that glides behind the choice.",
    Demo: SegmentedControlDemo,
  },
  {
    slug: "menu",
    name: "Menu",
    category: "Actions",
    entry: "menu",
    description: "A list of actions with typeahead, shortcuts and full keyboard support.",
    Demo: MenuDemo,
  },
  // Forms
  {
    slug: "input",
    name: "Input & Field",
    category: "Forms",
    entry: "input",
    description: "A text field wired to its label, description and validation message.",
    Demo: InputDemo,
  },
  {
    slug: "textarea",
    name: "Textarea",
    category: "Forms",
    entry: "textarea",
    description: "Multi-line text that grows with what you type.",
    Demo: TextareaDemo,
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    category: "Forms",
    entry: "checkbox",
    description: "Picks options from a list. The check pops in and fades out.",
    Demo: CheckboxDemo,
  },
  {
    slug: "radio-group",
    name: "Radio Group",
    category: "Forms",
    entry: "radio",
    description: "Picks exactly one option, here as selectable cards.",
    Demo: RadioGroupDemo,
  },
  {
    slug: "switch",
    name: "Switch",
    category: "Forms",
    entry: "switch",
    description: "Turns a setting on or off, with a thumb that stretches and springs.",
    Demo: SwitchDemo,
  },
  {
    slug: "slider",
    name: "Slider",
    category: "Forms",
    entry: "slider",
    description: "Picks a value from a range by dragging, clicking or the arrow keys.",
    Demo: SliderDemo,
  },
  // Pickers
  {
    slug: "select",
    name: "Select",
    category: "Pickers",
    entry: "select",
    description: "Picks one value from a list that opens over the page.",
    Demo: SelectDemo,
  },
  // Overlays
  {
    slug: "dialog",
    name: "Dialog",
    category: "Overlays",
    entry: "dialog",
    description: "A modal window that rises over a blurred backdrop and traps focus.",
    Demo: DialogDemo,
  },
  {
    slug: "alert-dialog",
    name: "Alert Dialog",
    category: "Overlays",
    entry: "alert-dialog",
    description: "Asks for a decision before something destructive happens.",
    Demo: AlertDialogDemo,
  },
  {
    slug: "drawer",
    name: "Drawer",
    category: "Overlays",
    entry: "drawer",
    description: "A sheet from the bottom edge that you can drag to dismiss.",
    Demo: DrawerDemo,
  },
  {
    slug: "popover",
    name: "Popover",
    category: "Overlays",
    entry: "popover",
    description: "Floating content that grows out of its trigger and flips away from edges.",
    Demo: PopoverDemo,
  },
  {
    slug: "hover-card",
    name: "Hover Card",
    category: "Overlays",
    entry: "hover-card",
    description: "Previews a link's destination when you pause on it.",
    Demo: HoverCardDemo,
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    category: "Overlays",
    entry: "tooltip",
    description: "A short hint on hover or focus. The next one in a toolbar opens instantly.",
    Demo: TooltipDemo,
  },
  {
    slug: "toast",
    name: "Toast",
    category: "Overlays",
    entry: "toast",
    description: "Brief notices that stack, fan out on hover and swipe away.",
    Demo: ToastDemo,
  },
  // Navigation
  {
    slug: "tabs",
    name: "Tabs",
    category: "Navigation",
    entry: "tabs",
    description:
      "Switches between panels, with a gliding indicator and panels that slide your way.",
    Demo: TabsDemo,
  },
  // Display
  {
    slug: "accordion",
    name: "Accordion",
    category: "Display",
    entry: "accordion",
    description: "Stacks sections that open and close with a measured height animation.",
    Demo: AccordionDemo,
  },
  {
    slug: "avatar",
    name: "Avatar",
    category: "Display",
    entry: "avatar",
    description: "A picture of a person, with initials until it loads or if it fails.",
    Demo: AvatarDemo,
  },
  {
    slug: "progress",
    name: "Progress",
    category: "Display",
    entry: "progress",
    description: "Shows how far a task has come, or that it's under way.",
    Demo: ProgressDemo,
  },
  {
    slug: "scroll-area",
    name: "Scroll Area",
    category: "Layout",
    entry: "scroll-area",
    description: "Native scrolling with thin overlay scrollbars that fade in while you scroll.",
    Demo: ScrollAreaDemo,
  },
  ...batchA,
  ...batchB,
  ...batchC,
  ...batchD,
];

export const findComponent = (slug: string) => library.find((item) => item.slug === slug);

/** Components in category order, for navigation and indexes. */
export const byCategory = CATEGORIES.map((category) => ({
  category,
  items: library.filter((item) => item.category === category),
})).filter((group) => group.items.length > 0);
