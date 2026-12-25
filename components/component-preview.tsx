"use client";

import Image from "next/image";
import React from "react";
import { Index } from "@/__registry__";
import { useConfig } from "@/hooks/use-config";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/default/ui/button";
import { Spinner } from "@/registry/default/ui/spinner";
import { styles } from "@/registry/registry-styles";

interface ComponentPreviewProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "preview"> {
  align?: "center" | "start" | "end";
  chromeLessOnMobile?: boolean;
  description?: string;
  hideCode?: boolean;
  name: string;
  preview?: boolean;
  previewClassName?: string;
  type?: "block" | "component" | "example";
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

export function ComponentPreview({
  name,
  type,
  children,
  className,
  align = "center",
  description: _description,
  hideCode = false,
  previewClassName,
  preview: _preview,
  chromeLessOnMobile = false,
  ...divProps
}: ComponentPreviewProps) {
  const [config, setConfig] = useConfig();
  const [isMobileCodeVisible, setIsMobileCodeVisible] = React.useState(false);
  const previewRef = React.useRef<HTMLDivElement>(null);
  const markReady = React.useCallback(() => {
    previewRef.current?.setAttribute("data-ready", "true");
  }, []);

  // Fallback to "default" if the configured style doesn't exist
  const styleExists = Index[config.style] !== undefined;
  const effectiveStyle = styleExists ? config.style : "default";

  // Reset config if style doesn't exist
  React.useEffect(() => {
    if (!styleExists && config.style !== "default") {
      setConfig({ ...config, style: "default" });
    }
  }, [styleExists, config, setConfig]);

  const index = styles.findIndex((style) => style.name === effectiveStyle);

  // oxlint-disable-next-line react/no-react-children -- children are one <Code> block per style, selected by index
  const Codes = React.Children.toArray(children) as React.ReactElement[];
  const Code = Codes[index];

  const Preview = React.useMemo(() => {
    const styleRegistry = Index[effectiveStyle] as
      | Record<string, RegistryComponentEntry>
      | undefined;

    if (!styleRegistry) {
      return (
        <p className="text-muted-foreground text-sm">
          Style{" "}
          <code className="relative rounded-md bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
            {effectiveStyle}
          </code>{" "}
          not found in registry.
        </p>
      );
    }

    const Component = styleRegistry[name]?.component;

    if (!Component) {
      return (
        <p className="text-muted-foreground text-sm">
          Component{" "}
          <code className="relative rounded-md bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm">
            {name}
          </code>{" "}
          not found in registry.
        </p>
      );
    }

    return <Component />;
  }, [name, effectiveStyle]);

  if (type === "block") {
    return (
      <div className="relative mt-6 aspect-[4/2.5] w-full overflow-hidden rounded-xl border md:-mx-1">
        <Image
          alt={name}
          className="absolute top-0 left-0 z-20 w-[970px] max-w-none bg-background sm:w-[1280px] md:hidden dark:hidden md:dark:hidden"
          height={900}
          src={`/r/styles/${effectiveStyle}/${name}-light.png`}
          width={1440}
        />
        <Image
          alt={name}
          className="absolute top-0 left-0 z-20 hidden w-[970px] max-w-none bg-background sm:w-[1280px] md:hidden dark:block md:dark:hidden"
          height={900}
          src={`/r/styles/${effectiveStyle}/${name}-dark.png`}
          width={1440}
        />
        <div className="absolute inset-0 hidden w-[1600px] bg-background md:block">
          {/* oxlint-disable-next-line react/iframe-missing-sandbox -- frames our own /view route, not third-party content. A real sandbox is not possible here: the demo needs allow-scripts to hydrate and allow-same-origin to reach localStorage for the theme, and that pair lets the frame drop its own sandbox anyway. */}
          <iframe
            className="size-full"
            src={`/view/styles/${effectiveStyle}/${name}`}
            title={`${name} preview`}
          />
        </div>
      </div>
    );
  }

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
            "preview relative flex min-h-72 w-full justify-center overflow-hidden p-10 isolate transform-gpu data-[align=center]:items-center data-[align=end]:items-end data-[align=start]:items-start data-[chromeless=true]:min-h-0 data-[chromeless=true]:p-0",
            previewClassName,
          )}
          data-align={align}
          data-chromeless={chromeLessOnMobile}
        >
          <React.Suspense
            fallback={
              <div className="flex w-full items-center justify-center gap-2 text-muted-foreground text-sm">
                <Spinner size={16} />
                Loading...
              </div>
            }
          >
            {Preview}
            <PreviewReady onReady={markReady} />
          </React.Suspense>
        </div>
      </div>
      {!hideCode && (
        <div
          className="[&_[data-rehype-pretty-code-figure]]:!m-0 relative overflow-hidden data-[mobile-code-visible=true]:**:data-[slot=copy-button]:flex **:data-[slot=copy-button]:right-4 **:data-[slot=copy-button]:hidden [&_[data-rehype-pretty-code-figure]]:rounded-t-none [&_[data-rehype-pretty-code-figure]]:border-t [&_pre]:max-h-72"
          data-mobile-code-visible={isMobileCodeVisible}
          data-slot="code"
        >
          {isMobileCodeVisible ? (
            Code
          ) : (
            <div className="relative">
              {/* Height, not max-height: the wrapper above sets `[&_pre]:max-h-72` at the same
                  specificity, and Tailwind orders the larger value last, so a `max-h-*` peek here
                  silently loses. `h-24` is the 14px top padding plus three 25px lines. */}
              <div className="[&_[data-rehype-pretty-code-figure]]:!m-0 [&_[data-rehype-pretty-code-figure]]:rounded-t-none [&_[data-rehype-pretty-code-figure]]:border-t [&_pre]:h-24 [&_pre]:overflow-hidden">
                {Code}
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
                    setIsMobileCodeVisible(true);
                  }}
                  size="sm"
                  type="button"
                  variant="outline"
                >
                  View Code
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
