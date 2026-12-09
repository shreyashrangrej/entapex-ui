"use client";

import { useEffect, useState } from "react";
import { Progress } from "@/components/kit/progress";

export function ProgressDemo() {
  const [value, setValue] = useState(12);

  // Fake an upload: climb in uneven steps, hold at 100, start over.
  useEffect(() => {
    const id = setInterval(() => {
      setValue((current) =>
        current >= 100 ? 0 : Math.min(100, current + 7 + Math.round(Math.random() * 14)),
      );
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex w-full max-w-72 flex-col gap-6">
      <Progress label="Uploading assets" value={value} />
      <Progress label="Preparing build" value={null} />
    </div>
  );
}
