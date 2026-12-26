"use client";

import { CheckIcon, CircleAlertIcon, ClipboardIcon } from "blode-icons-react";
import * as React from "react";

import { IconSwap } from "@/registry/default/ui/icon-swap";

type CopyState = "idle" | "copied" | "error";

const RESET_MS = 2000;

/** Whether the text reached the clipboard, which insecure origins do not have. */
const writeToClipboard = async (value: string) => {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
};

const useCopyState = () => {
  const [state, setState] = React.useState<CopyState>("idle");
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (timer.current) {
        clearTimeout(timer.current);
      }
    },
    [],
  );

  const copy = React.useCallback(async (value: string) => {
    if (timer.current) {
      clearTimeout(timer.current);
    }

    const isCopied = await writeToClipboard(value);
    setState(isCopied ? "copied" : "error");
    timer.current = setTimeout(() => setState("idle"), RESET_MS);
    return isCopied;
  }, []);

  return { copy, state };
};

const CopyIcon = ({ state }: { state: CopyState }) => (
  <IconSwap
    icons={{ copied: <CheckIcon />, error: <CircleAlertIcon />, idle: <ClipboardIcon /> }}
    value={state}
  />
);

export { CopyIcon, useCopyState };
