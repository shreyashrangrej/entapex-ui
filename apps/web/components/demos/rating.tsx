"use client";

import { useState } from "react";
import { Field, FieldLabel } from "@/components/kit/input";
import { Rating } from "@/components/kit/rating";

const words = ["Poor", "Fair", "Good", "Great", "Excellent"];

export function RatingDemo() {
  const [score, setScore] = useState<number | null>(4);

  return (
    <div className="flex w-full max-w-72 flex-col gap-5">
      <div className="flex items-center gap-2 text-sm">
        <span className="font-semibold tabular-nums">4.6</span>
        <Rating readOnly value={4.6} getValueLabel={(value) => `${value} out of 5 stars`} />
        <span className="text-muted-foreground tabular-nums">1,284 reviews</span>
      </div>
      <Field>
        <FieldLabel>How was your stay?</FieldLabel>
        <div className="flex items-center gap-3">
          <Rating name="score" value={score} onValueChange={setScore} />
          <span className="min-w-20 text-muted-foreground text-sm" aria-hidden="true">
            {score ? words[score - 1] : "Not rated"}
          </span>
        </div>
      </Field>
    </div>
  );
}
