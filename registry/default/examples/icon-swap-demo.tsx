"use client";

import { ArrowUpIcon, CheckIcon, PauseIcon, PlayIcon } from "blode-icons-react";
import { useEffect, useState } from "react";

import { Button } from "@/registry/default/ui/button";
import { IconSwap } from "@/registry/default/ui/icon-swap";

export default function IconSwapDemo() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isSent, setIsSent] = useState(false);

  useEffect(() => {
    if (!isSent) {
      return;
    }
    const timer = setTimeout(() => setIsSent(false), 2000);
    return () => clearTimeout(timer);
  }, [isSent]);

  return (
    <div className="flex items-center gap-3">
      <Button
        aria-label={isPlaying ? "Pause walkthrough" : "Play walkthrough"}
        onClick={() => setIsPlaying((current) => !current)}
        size="icon"
        variant="outline"
      >
        <IconSwap
          icons={{ pause: <PauseIcon />, play: <PlayIcon /> }}
          value={isPlaying ? "pause" : "play"}
        />
      </Button>
      <Button onClick={() => setIsSent(true)}>
        <IconSwap
          icons={{ send: <ArrowUpIcon />, sent: <CheckIcon /> }}
          value={isSent ? "sent" : "send"}
        />
        {isSent ? "Invoice sent" : "Send invoice"}
      </Button>
    </div>
  );
}
