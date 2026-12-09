"use client";

import { MoonIcon, SunIcon } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/kit/button";

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Toggle dark mode"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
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
