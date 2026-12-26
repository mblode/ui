"use client";

import { CheckIcon, CircleAlertIcon, ClipboardIcon } from "blode-icons-react";
import * as React from "react";

import { IconSwap } from "@/registry/default/ui/icon-swap";

type CopyState = "idle" | "copied" | "error";

const RESET_MS = 2000;

/** Text, or a function that fetches it. */
type CopyValue = string | (() => Promise<string>);

/** Whether the text reached the clipboard, which insecure origins do not have. */
const writeToClipboard = async (value: CopyValue) => {
  try {
    if (typeof value === "string") {
      await navigator.clipboard.writeText(value);
    } else {
      // The write has to start inside the click, or Safari refuses it, so the
      // clipboard is handed the promise and waits for the text itself.
      const text = value().then((result) => new Blob([result], { type: "text/plain" }));
      await navigator.clipboard.write([new ClipboardItem({ "text/plain": text })]);
    }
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

  const copy = React.useCallback(async (value: CopyValue) => {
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
