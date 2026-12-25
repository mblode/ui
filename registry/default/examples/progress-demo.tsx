"use client";

import { useEffect, useState } from "react";
import { Progress } from "@/registry/default/ui/progress";

export default function ProgressDemo() {
  const [progress, setProgress] = useState(20);

  useEffect(() => {
    const timer = setTimeout(() => setProgress(60), 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="grid w-full max-w-sm gap-3 text-sm">
      <div className="flex justify-between gap-4">
        <span className="font-medium">Uploading photos</span>
        <span className="text-muted-foreground">{progress / 20} of 5</span>
      </div>
      <Progress aria-label="Uploading photos" value={progress} />
    </div>
  );
}
