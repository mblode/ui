"use client";

import { useState } from "react";
import { Slider } from "@/registry/default/ui/slider";

export const SliderDemo = () => {
  const [deposit, setDeposit] = useState(30);

  return (
    <div className="grid w-full max-w-xs gap-4 text-sm">
      <div className="flex justify-between gap-4">
        <span className="font-medium">Deposit</span>
        <output className="tabular-figures text-muted-foreground">{deposit}%</output>
      </div>
      <Slider
        aria-label="Deposit"
        max={100}
        onValueChange={(value) => setDeposit(Array.isArray(value) ? value[0] : value)}
        step={5}
        value={[deposit]}
      />
    </div>
  );
};
