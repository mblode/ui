"use client";

import React from "react";
import { Index } from "@/__registry__";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/default/ui/button";
import { Spinner } from "@/registry/default/ui/spinner";

interface ComponentPreviewProps extends React.ComponentProps<"div"> {
  align?: "center" | "start" | "end";
  /** The demo's source, which `expandMdx` puts here. */
  children?: React.ReactNode;
  hideCode?: boolean;
  name: string;
  previewClassName?: string;
}

interface RegistryComponentEntry {
  component?: React.ComponentType;
}

/**
 * Demos load on their own after the page. This mounts with the demo, so the
 * attribute it sets tells the browser tests that there is something to test.
 */
const PreviewReady = ({ onReady }: { onReady: () => void }) => {
  React.useEffect(onReady, [onReady]);

  return null;
};

const demos = Index.default as Record<string, RegistryComponentEntry>;

export function ComponentPreview({
  name,
  children,
  className,
  align = "center",
  hideCode = false,
  previewClassName,
  ...divProps
}: ComponentPreviewProps) {
  const [isCodeVisible, setIsCodeVisible] = React.useState(false);
  const previewRef = React.useRef<HTMLDivElement>(null);
  const markReady = React.useCallback(() => {
    previewRef.current?.setAttribute("data-ready", "true");
  }, []);

  // `expandMdx` fails the build on a name the registry does not have.
  const Demo = demos[name]?.component;

  return (
    <div
      className={cn(
        "group relative mt-4 mb-12 flex flex-col overflow-hidden rounded-xl border",
        className,
      )}
      data-slot="component-preview"
      {...divProps}
    >
      <div data-slot="preview" dir="ltr" ref={previewRef}>
        <div
          className={cn(
            // biome-ignore lint/nursery/useSortedClasses: keep class order identical to shadcn-ui v4
            // `min-h-72`, not shadcn's `h-72`: a demo taller than the box was silently cropped, and
            // upstream's remedy is a hand-tuned `previewClassName` per page. The floor keeps short
            // previews uniform, and out-of-flow overlays never contributed to the height anyway.
            "preview relative flex min-h-72 w-full justify-center overflow-hidden p-10 isolate transform-gpu data-[align=center]:items-center data-[align=end]:items-end data-[align=start]:items-start",
            previewClassName,
          )}
          data-align={align}
        >
          <React.Suspense
            fallback={
              <div className="flex w-full items-center justify-center gap-2 text-muted-foreground text-sm">
                <Spinner size={16} />
                Loading…
              </div>
            }
          >
            {Demo ? <Demo /> : null}
            <PreviewReady onReady={markReady} />
          </React.Suspense>
        </div>
      </div>
      {!hideCode && (
        <div
          className="[&_[data-rehype-pretty-code-figure]]:!m-0 relative overflow-hidden data-[code-visible=true]:**:data-[slot=copy-button]:flex **:data-[slot=copy-button]:right-4 **:data-[slot=copy-button]:hidden [&_[data-rehype-pretty-code-figure]]:rounded-t-none [&_[data-rehype-pretty-code-figure]]:border-t [&_pre]:max-h-72"
          data-code-visible={isCodeVisible}
          data-slot="code"
        >
          {isCodeVisible ? (
            children
          ) : (
            <div className="relative">
              {/* Height, not max-height: the wrapper above sets `[&_pre]:max-h-72` at the same
                  specificity, and Tailwind orders the larger value last, so a `max-h-*` peek here
                  silently loses. `h-24` is the 14px top padding plus three 25px lines. */}
              <div className="[&_[data-rehype-pretty-code-figure]]:!m-0 [&_[data-rehype-pretty-code-figure]]:rounded-t-none [&_[data-rehype-pretty-code-figure]]:border-t [&_pre]:h-24 [&_pre]:overflow-hidden">
                {children}
              </div>
              <div className="absolute inset-0 flex items-center justify-center pb-4">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(to top, var(--color-code), color-mix(in oklab, var(--color-code) 60%, transparent), transparent)",
                  }}
                />
                <Button
                  className="relative z-10 rounded-lg bg-background text-foreground shadow-none hover:bg-muted dark:bg-background dark:text-foreground dark:hover:bg-muted"
                  onClick={() => {
                    setIsCodeVisible(true);
                  }}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  View code
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
