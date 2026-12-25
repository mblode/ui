"use client";

import { CheckIcon, CircleAlertIcon, ClipboardIcon } from "blode-icons-react";
import * as React from "react";

import { ScrollablePre } from "@/components/scrollable-pre";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/default/ui/button";

interface InstallCommandProps extends Omit<React.ComponentProps<"div">, "onCopy"> {
  command: string;
  /** Fires after a successful copy. */
  onCopy?: () => void;
}

type CopyState = "idle" | "copied" | "error";

const RESET_MS = 2000;

const STATUS_TEXT: Record<CopyState, string> = {
  copied: "Command copied",
  error: "Couldn’t copy. Select the command and copy it by hand.",
  idle: "",
};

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

const CopyIcon = ({ state }: { state: CopyState }) => {
  if (state === "copied") {
    return <CheckIcon aria-hidden="true" />;
  }
  if (state === "error") {
    return <CircleAlertIcon aria-hidden="true" />;
  }
  return <ClipboardIcon aria-hidden="true" />;
};

/**
 * A copyable install command.
 *
 * The copy button covers all three states: idle, copied, and a failed copy
 * (no clipboard permission, or an insecure context), which is announced with a
 * recovery rather than failing silently.
 */
const InstallCommand = ({ className, command, onCopy, ...props }: InstallCommandProps) => {
  const { copy, state } = useCopyState();

  const handleCopy = async () => {
    if (await copy(command)) {
      onCopy?.();
    }
  };

  return (
    <div
      className={cn("w-full min-w-0 overflow-hidden rounded-xl border bg-code", className)}
      data-slot="install-command"
      {...props}
    >
      <div className="flex items-center">
        <ScrollablePre className="no-scrollbar min-w-0 flex-1 overflow-x-auto py-3 pl-4 font-mono outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset text-[0.8125rem] text-foreground leading-6">
          <code>
            <span aria-hidden="true" className="select-none text-muted-foreground">
              ${" "}
            </span>
            {command}
          </code>
        </ScrollablePre>
        <Button
          aria-label="Copy install command"
          // 36px drawn, 46px to a finger: the ::after pads the hit area on touch.
          className="mr-1.5 shrink-0 self-center after:absolute after:-inset-1.5 pointer-fine:after:hidden"
          data-state={state}
          onClick={handleCopy}
          size="icon-sm"
          variant="ghost"
        >
          <CopyIcon state={state} />
        </Button>
      </div>
      <output
        aria-live="polite"
        className={cn(
          state === "error" ? "block border-t px-4 py-2 text-muted-foreground text-xs" : "sr-only",
        )}
      >
        {STATUS_TEXT[state]}
      </output>
    </div>
  );
};

export { CopyIcon, InstallCommand, useCopyState };
