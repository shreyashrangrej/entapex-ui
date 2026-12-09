"use client";

import { RotateCcwIcon, SlidersHorizontalIcon } from "lucide-react";
import { useEffect, useState } from "react";
import { CopyButton } from "@/components/copy-button";
import { Button, buttonStyles } from "@/components/kit/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/kit/popover";
import { Radio, RadioGroup } from "@/components/kit/radio-group";
import { SegmentedControl, SegmentedControlItem } from "@/components/kit/segmented-control";
import { DEFAULT_LOOK, LOOK_KEY, LOOK_VARIABLES, type Look, RADII, STYLES } from "@/lib/look";

function applyLook(look: Look) {
  const set = () => {
    const data = document.documentElement.dataset;
    // The defaults live on :root, so they need no attribute.
    if (look.style === DEFAULT_LOOK.style) delete data.style;
    else data.style = look.style;
    if (look.radius === DEFAULT_LOOK.radius) delete data.radius;
    else data.radius = look.radius;
  };
  // A view transition cross-fades the page between proportions instead of jumping.
  if (document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.startViewTransition(set);
  } else set();
  try {
    localStorage.setItem(LOOK_KEY, JSON.stringify(look));
  } catch {
    // Storage blocked (private mode): the look still applies for this visit.
  }
}

/** The resolved variables as a :root block, ready to paste into a project's globals.css. */
function lookCss() {
  const styles = getComputedStyle(document.documentElement);
  const lines = LOOK_VARIABLES.map((name) => `  ${name}: ${styles.getPropertyValue(name).trim()};`);
  return `:root {\n${lines.join("\n")}\n}`;
}

export function Customizer() {
  const [look, setLook] = useState<Look>(DEFAULT_LOOK);
  const [css, setCss] = useState("");

  // Pick up what the pre-paint script applied from storage.
  useEffect(() => {
    const data = document.documentElement.dataset;
    setLook({
      style: data.style ?? DEFAULT_LOOK.style,
      radius: data.radius ?? DEFAULT_LOOK.radius,
    });
  }, []);

  const update = (next: Partial<Look>) => {
    const merged = { ...look, ...next };
    setLook(merged);
    applyLook(merged);
  };

  return (
    <Popover onOpenChange={(open) => open && setCss(lookCss())}>
      <PopoverTrigger
        aria-label="Customize"
        className={buttonStyles({
          variant: "ghost",
          size: "sm",
          className:
            "rounded-full text-muted-foreground hover:text-foreground max-sm:size-(--control-h) max-sm:px-0",
        })}
      >
        <SlidersHorizontalIcon aria-hidden="true" />
        <span className="max-sm:hidden">Customize</span>
      </PopoverTrigger>
      <PopoverContent align="end" className="w-80 gap-4">
        <div className="flex flex-col gap-1">
          <PopoverTitle className="font-heading font-semibold">Customize</PopoverTitle>
          <PopoverDescription className="text-xs">
            Changes every component on this site, and stays after a reload.
          </PopoverDescription>
        </div>

        <div className="flex flex-col gap-2">
          <span id="look-style" className="font-medium text-xs">
            Style
          </span>
          <RadioGroup
            aria-labelledby="look-style"
            value={look.style}
            onValueChange={(style) => update({ style: String(style) })}
            className="gap-1"
          >
            {STYLES.map((style) => (
              <label
                key={style.value}
                className="flex cursor-pointer items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-accent has-data-checked:bg-accent"
              >
                <Radio value={style.value} />
                <span className="font-medium text-sm">{style.name}</span>
                <span className="ml-auto text-muted-foreground text-xs">{style.hint}</span>
              </label>
            ))}
          </RadioGroup>
        </div>

        <div className="flex flex-col gap-2">
          <span id="look-radius" className="font-medium text-xs">
            Radius <span className="font-normal text-muted-foreground">(rem)</span>
          </span>
          <SegmentedControl
            aria-labelledby="look-radius"
            value={look.radius}
            onValueChange={(radius) => update({ radius: String(radius) })}
            className="w-full"
          >
            {RADII.map((radius) => (
              <SegmentedControlItem key={radius} value={radius} className="font-mono">
                {radius}
              </SegmentedControlItem>
            ))}
          </SegmentedControl>
        </div>

        <div className="flex items-center justify-between gap-2 border-t pt-3">
          <Button variant="ghost" size="sm" onClick={() => update(DEFAULT_LOOK)}>
            <RotateCcwIcon aria-hidden="true" />
            Reset
          </Button>
          <span className="flex items-center gap-1 text-muted-foreground text-xs">
            Copy CSS
            <CopyButton text={css} label="Copy the look as CSS variables" />
          </span>
        </div>
      </PopoverContent>
    </Popover>
  );
}
