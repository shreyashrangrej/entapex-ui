"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import type { MouseEvent } from "react";
import { Button } from "@/components/kit/button";

// The latest reveal, so an older one finishing can't turn transitions back on mid-switch.
let running: ViewTransition | undefined;

export function ThemeToggle() {
  const { setTheme } = useTheme();

  function toggle(event: MouseEvent<HTMLElement>) {
    const root = document.documentElement;
    // Read the DOM, not React state: a second quick click must flip what is on screen.
    const next = root.classList.contains("dark") ? "light" : "dark";
    // No View Transitions (or less motion asked): next-themes switches at once, transitions off.
    if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    root.classList.add("theme-switching");
    // Set the class ourselves so the view transition captures the new theme synchronously.
    const transition = document.startViewTransition(() => {
      root.classList.toggle("dark", next === "dark");
      root.style.colorScheme = next;
      setTheme(next);
    });
    running = transition;
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        {
          // Even ease-in-out: the edge sweeps at a steady pace instead of jumping, then crawling.
          duration: 600,
          easing: "cubic-bezier(0.65, 0, 0.35, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    });
    transition.finished.finally(() => {
      if (running === transition) root.classList.remove("theme-switching");
    });
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle dark mode"
      className="rounded-full"
      onClick={toggle}
    >
      {/* Icons swap with CSS on the `dark` class, so the server HTML is already right. */}
      <SunIcon
        aria-hidden="true"
        className="transition-[rotate,scale] duration-300 ease-spring dark:-rotate-90 dark:scale-0"
      />
      <MoonIcon
        aria-hidden="true"
        className="absolute rotate-90 scale-0 transition-[rotate,scale] duration-300 ease-spring dark:rotate-0 dark:scale-100"
      />
    </Button>
  );
}
