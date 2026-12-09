import type { ComponentType } from "react";
import { AccordionDemo } from "@/components/demos/accordion";
import { ButtonDemo } from "@/components/demos/button";
import { CheckboxDemo } from "@/components/demos/checkbox";
import { DialogDemo } from "@/components/demos/dialog";
import { MenuDemo } from "@/components/demos/menu";
import { PopoverDemo } from "@/components/demos/popover";
import { SliderDemo } from "@/components/demos/slider";
import { SwitchDemo } from "@/components/demos/switch";
import { TabsDemo } from "@/components/demos/tabs";
import { TooltipDemo } from "@/components/demos/tooltip";

/** Every library component. `slug` names its demo in components/demos and its ui-sdk entry. */
export type LibraryComponent = {
  slug: string;
  name: string;
  description: string;
  Demo: ComponentType;
};

export const library: LibraryComponent[] = [
  {
    slug: "button",
    name: "Button",
    description: "Runs an action, and shows a spinner while the action's promise runs.",
    Demo: ButtonDemo,
  },
  {
    slug: "switch",
    name: "Switch",
    description: "Turns a setting on or off, with a thumb that stretches and springs.",
    Demo: SwitchDemo,
  },
  {
    slug: "checkbox",
    name: "Checkbox",
    description: "Picks options from a list. The check pops in and fades out.",
    Demo: CheckboxDemo,
  },
  {
    slug: "slider",
    name: "Slider",
    description: "Picks a value from a range by dragging, clicking or the arrow keys.",
    Demo: SliderDemo,
  },
  {
    slug: "tabs",
    name: "Tabs",
    description:
      "Switches between panels, with a gliding indicator and panels that slide your way.",
    Demo: TabsDemo,
  },
  {
    slug: "accordion",
    name: "Accordion",
    description: "Stacks sections that open and close with a measured height animation.",
    Demo: AccordionDemo,
  },
  {
    slug: "dialog",
    name: "Dialog",
    description: "A modal window that rises over a blurred backdrop and traps focus.",
    Demo: DialogDemo,
  },
  {
    slug: "popover",
    name: "Popover",
    description: "Floating content that grows out of its trigger and flips away from edges.",
    Demo: PopoverDemo,
  },
  {
    slug: "tooltip",
    name: "Tooltip",
    description: "A short hint on hover or focus. The next one in a toolbar opens instantly.",
    Demo: TooltipDemo,
  },
  {
    slug: "menu",
    name: "Menu",
    description: "A list of actions with typeahead, shortcuts and full keyboard support.",
    Demo: MenuDemo,
  },
];

export const findComponent = (slug: string) => library.find((item) => item.slug === slug);
