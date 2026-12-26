"use client";

import { useState } from "react";

import { ColorPicker } from "@/registry/default/ui/color-picker";

export const ColorPickerCommit = () => {
  const [color, setColor] = useState("#D25188");
  const [saved, setSaved] = useState("#D25188");

  return (
    <div className="flex flex-col items-center gap-3">
      <ColorPicker
        aria-label="Theme colour"
        className="w-44"
        onValueChange={setColor}
        onValueCommit={setSaved}
        value={color}
      />
      <dl className="grid grid-cols-[auto_auto] gap-x-3 gap-y-1 text-sm">
        <dt className="text-muted-foreground">Preview</dt>
        <dd className="tabular-figures">{color}</dd>
        <dt className="text-muted-foreground">Saved</dt>
        <dd className="tabular-figures">{saved}</dd>
      </dl>
    </div>
  );
};
