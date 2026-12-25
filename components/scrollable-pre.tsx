"use client";

import type { ComponentProps } from "react";

import { useOverflow } from "@/registry/default/hooks/use-overflow";

/** A `<pre>` that takes a tab stop only while it has something to scroll. */
export function ScrollablePre({ ref, ...props }: ComponentProps<"pre">) {
  const { isOverflowing, ref: overflowRef } = useOverflow(ref);

  // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll container needs a tab stop to scroll by keyboard
  return <pre {...props} ref={overflowRef} tabIndex={isOverflowing ? 0 : undefined} />;
}
