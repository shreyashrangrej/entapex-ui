"use client";

import { ArrowRightIcon } from "lucide-react";
import { Button } from "@/components/kit/button";

const save = () => new Promise((resolve) => setTimeout(resolve, 1500));

export function ButtonDemo() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      {/* Returning a promise keeps the button pending until it settles. */}
      <Button onClick={save}>Save changes</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">
        <span>Learn more</span>
        <ArrowRightIcon aria-hidden="true" />
      </Button>
    </div>
  );
}
