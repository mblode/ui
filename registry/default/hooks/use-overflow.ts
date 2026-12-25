"use client";

import { useCallback, useState } from "react";
import type { Ref } from "react";

/** Sets a ref of either kind and returns what undoes it. */
const attach = <T>(ref: Ref<T> | undefined, element: T) => {
  if (typeof ref === "function") {
    const cleanup = ref(element);
    return typeof cleanup === "function" ? cleanup : () => ref(null);
  }

  if (ref) {
    ref.current = element;
  }

  return () => {
    if (ref) {
      ref.current = null;
    }
  };
};

/**
 * Whether an element has more content than it can show. A scroll container with
 * nothing focusable inside it is out of reach of the keyboard, so it needs
 * `tabIndex={0}`, but only while it scrolls: an extra tab stop on content that
 * already fits is noise.
 *
 * Pass the caller's own ref as `forwardedRef` when the component accepts one.
 */
export const useOverflow = <T extends HTMLElement>(forwardedRef?: Ref<T>) => {
  const [isOverflowing, setIsOverflowing] = useState(false);

  const ref = useCallback(
    (element: T) => {
      const detach = attach(forwardedRef, element);

      const measure = () =>
        setIsOverflowing(
          element.scrollWidth > element.clientWidth || element.scrollHeight > element.clientHeight,
        );

      // The container keeps its own size when its content grows, so watch the
      // children as well, and pick up the ones that arrive later.
      const sizes = new ResizeObserver(measure);
      const observeChildren = () => {
        for (const child of element.children) {
          sizes.observe(child);
        }
      };
      sizes.observe(element);
      observeChildren();

      const arrivals = new MutationObserver(() => {
        observeChildren();
        measure();
      });
      arrivals.observe(element, { childList: true });

      return () => {
        sizes.disconnect();
        arrivals.disconnect();
        detach();
      };
    },
    [forwardedRef],
  );

  return { isOverflowing, ref };
};
