"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export const useCopyToClipboard = ({
  timeout = 2000,
  onCopy,
}: {
  timeout?: number;
  onCopy?: () => void;
} = {}) => {
  const [isCopied, setIsCopied] = useState(false);
  // oxlint-disable-next-line unicorn/no-useless-undefined -- React 19's useRef requires an explicit initial value
  const resetRef = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(resetRef.current), []);

  /**
   * Resolves to whether the value reached the clipboard, so a caller never
   * confirms a copy that did not happen. It fails on an insecure origin, where
   * `navigator.clipboard` does not exist, and when the browser blocks the write.
   */
  const copyToClipboard = useCallback(
    async (value: string): Promise<boolean> => {
      if (!value || typeof navigator === "undefined" || !navigator.clipboard) {
        return false;
      }

      try {
        await navigator.clipboard.writeText(value);
      } catch (error) {
        console.error(error);
        return false;
      }

      setIsCopied(true);
      window.clearTimeout(resetRef.current);

      if (timeout !== 0) {
        resetRef.current = window.setTimeout(() => setIsCopied(false), timeout);
      }

      onCopy?.();
      return true;
    },
    [onCopy, timeout],
  );

  return { copyToClipboard, isCopied };
};
