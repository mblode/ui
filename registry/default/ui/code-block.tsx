"use client";

import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import type * as React from "react";

import { cn } from "cn";
import { useOverflow } from "@/registry/default/hooks/use-overflow";
import { CopyButton } from "@/registry/default/ui/copy-button";

const CodeBlock = ({
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }) => (
  <div
    className={cn(
      "group/code-block relative flex w-full min-w-0 flex-col overflow-hidden rounded-xl border bg-code text-code-foreground text-sm data-[size=sm]:rounded-lg data-[size=sm]:text-xs",
      className,
    )}
    data-size={size}
    data-slot="code-block"
    {...props}
  />
);

const CodeBlockHeader = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    className={cn(
      "flex min-h-11 min-w-0 shrink-0 items-center gap-2 border-b py-1.5 pr-1.5 pl-4 group-data-[size=sm]/code-block:min-h-9 group-data-[size=sm]/code-block:py-0.5 group-data-[size=sm]/code-block:pr-0.5 group-data-[size=sm]/code-block:pl-3",
      className,
    )}
    data-slot="code-block-header"
    {...props}
  />
);

const CodeBlockTitle = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    className={cn(
      "flex min-w-0 items-center gap-2 truncate font-medium font-sans text-muted-foreground [&_svg:not([class*='size-'])]:size-4 [&_svg]:pointer-events-none [&_svg]:shrink-0",
      className,
    )}
    data-slot="code-block-title"
    {...props}
  />
);

/** Sits at the end of the header, or floats over the code when there is no header. */
const CodeBlockActions = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    className={cn(
      "ml-auto flex shrink-0 items-center gap-1 [[data-slot=code-block]>&]:absolute [[data-slot=code-block]>&]:top-1.5 [[data-slot=code-block]>&]:right-1.5 [[data-slot=code-block]>&]:z-10 [[data-slot=code-block]>&]:rounded-md [[data-slot=code-block]>&]:bg-code",
      className,
    )}
    data-slot="code-block-actions"
    {...props}
  />
);

const CodeBlockCopyButton = ({
  className,
  label = "Copy code",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof CopyButton>) => (
  <CopyButton
    className={cn("text-muted-foreground hover:text-foreground", className)}
    data-slot="code-block-copy-button"
    label={label}
    size={size}
    {...props}
  />
);

const codeBlockLineVariants = cva(
  "relative -mx-4 block min-h-lh px-4 before:select-none before:text-right before:text-code-number after:absolute after:top-0 after:left-1.5 after:select-none group-data-[size=sm]/code-block:-mx-3 group-data-[size=sm]/code-block:px-3 in-data-numbered:col-span-2 in-data-numbered:grid in-data-numbered:grid-cols-subgrid in-data-numbered:gap-x-4 in-data-numbered:[counter-increment:line] in-data-numbered:before:content-[counter(line)] in-data-numbered:supports-[content:counter(line)_/_'']:before:content-[counter(line)_/_'']",
  {
    defaultVariants: {
      variant: "default",
    },
    variants: {
      variant: {
        added: "bg-success/10 after:text-success after:content-['+']",
        default: "",
        highlighted: "bg-code-highlight",
        removed: "bg-destructive/10 after:text-destructive after:content-['−']",
      },
    },
  },
);

const CodeBlockLine = ({
  children,
  className,
  variant,
  ...props
}: React.ComponentProps<"span"> & VariantProps<typeof codeBlockLineVariants>) => (
  <span
    className={cn(codeBlockLineVariants({ variant }), className)}
    data-slot="code-block-line"
    data-variant={variant ?? "default"}
    {...props}
  >
    {/* An empty line keeps its newline, so copying a selection keeps the gap. */}
    <span className="min-w-0">
      {children === "" || children === undefined || children === null ? "\n" : children}
    </span>
  </span>
);

interface CodeBlockContentProps extends React.ComponentProps<"pre"> {
  /** Numbers each line. A string child is split for you; otherwise pass `CodeBlockLine`s. */
  lineNumbers?: boolean;
  /** The first line number (default: 1) */
  startLine?: number;
  /** Wraps long lines instead of scrolling them (default: false) */
  wrap?: boolean;
}

const CodeBlockContent = ({
  children,
  className,
  lineNumbers = false,
  ref,
  startLine = 1,
  style,
  wrap = false,
  ...props
}: CodeBlockContentProps) => {
  const { isOverflowing, ref: overflowRef } = useOverflow(ref);

  return (
    <pre
      className={cn(
        "min-h-0 min-w-0 overflow-auto p-4 text-left font-mono leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset group-data-[size=sm]/code-block:p-3 data-wrap:whitespace-pre-wrap data-wrap:wrap-break-word",
        className,
      )}
      data-numbered={lineNumbers || undefined}
      data-slot="code-block-content"
      data-wrap={wrap || undefined}
      // Code reads left to right whatever the page does.
      dir="ltr"
      ref={overflowRef}
      style={{ counterReset: `line ${startLine - 1}`, ...style }}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll container needs a tab stop to scroll by keyboard
      tabIndex={isOverflowing ? 0 : undefined}
      {...props}
    >
      <code className="grid min-w-max content-start in-data-numbered:grid-cols-[auto_1fr] in-data-wrap:min-w-0">
        {lineNumbers && typeof children === "string"
          ? children
              .replace(/\n$/u, "")
              .split("\n")
              .map((line, index) => <CodeBlockLine key={index}>{line}</CodeBlockLine>)
          : children}
      </code>
    </pre>
  );
};

export {
  CodeBlock,
  CodeBlockActions,
  CodeBlockContent,
  CodeBlockCopyButton,
  CodeBlockHeader,
  CodeBlockLine,
  CodeBlockTitle,
};
export type { CodeBlockContentProps };
