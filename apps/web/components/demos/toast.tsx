"use client";

import { Button } from "@/components/kit/button";
import { toast } from "@/components/kit/toast";

// The <Toaster /> region lives once in app/layout.tsx.
export function ToastDemo() {
  return (
    <div className="flex flex-wrap justify-center gap-3">
      <Button onClick={() => toast("Changes saved", { description: "Your settings are live." })}>
        Save
      </Button>
      <Button
        variant="outline"
        onClick={() =>
          toast("Deploy queued", {
            description: `Build #${Math.floor(Math.random() * 900) + 100} starts in a moment.`,
          })
        }
      >
        Deploy
      </Button>
    </div>
  );
}
