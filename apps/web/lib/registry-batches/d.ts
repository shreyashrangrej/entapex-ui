import { CarouselDemo } from "@/components/demos/carousel";
import { CollapsibleDemo } from "@/components/demos/collapsible";
import { ImageCropperDemo } from "@/components/demos/image-cropper";
import { MeterDemo } from "@/components/demos/meter";
import { PreferencesDemo } from "@/components/demos/preferences";
import { ResizableDemo } from "@/components/demos/resizable";
import { SeparatorDemo } from "@/components/demos/separator";
import { TimelineDemo } from "@/components/demos/timeline";
import { WaterfallDemo } from "@/components/demos/waterfall";
import type { LibraryComponent } from "@/lib/registry";

/** Batch D of the library. Each entry's demo lives in components/demos/<slug>.tsx. */
export const batchD: LibraryComponent[] = [
  // Layout
  {
    slug: "collapsible",
    name: "Collapsible",
    category: "Layout",
    entry: "collapsible",
    description: "Shows and hides one panel, animating its height as it opens and closes.",
    Demo: CollapsibleDemo,
  },
  {
    slug: "separator",
    name: "Separator",
    category: "Layout",
    entry: "separator",
    description: "A line between groups of content, across a column or down a row.",
    Demo: SeparatorDemo,
  },
  {
    slug: "resizable",
    name: "Resizable",
    category: "Layout",
    entry: "resizable",
    description: "Panes you size by dragging the handle between them, or with the arrow keys.",
    Demo: ResizableDemo,
  },
  {
    slug: "carousel",
    name: "Carousel",
    category: "Layout",
    entry: "carousel",
    description: "Pages through slides with native swipes, buttons, dots and the arrow keys.",
    Demo: CarouselDemo,
  },
  // Display
  {
    slug: "meter",
    name: "Meter",
    category: "Display",
    entry: "meter",
    description: "Shows a reading in a known range, like storage used or a budget spent.",
    Demo: MeterDemo,
  },
  {
    slug: "timeline",
    name: "Timeline",
    category: "Display",
    entry: "timeline",
    description: "Dated events in order, with each step's status and arrow keys between them.",
    Demo: TimelineDemo,
  },
  {
    slug: "waterfall",
    name: "Waterfall",
    category: "Display",
    entry: "waterfall",
    description: "Requests or spans as bars on one time axis, with nested spans that expand.",
    Demo: WaterfallDemo,
  },
  {
    slug: "image-cropper",
    name: "Image Cropper",
    category: "Display",
    entry: "image-cropper",
    description: "Picks the part of an image to keep, by dragging, resizing or the keyboard.",
    Demo: ImageCropperDemo,
  },
  // Utilities
  {
    slug: "preferences",
    name: "Preferences",
    category: "Utilities",
    entry: "preferences",
    description: "Puts a saved choice on a data attribute, so styles follow it from first paint.",
    Demo: PreferencesDemo,
  },
];
