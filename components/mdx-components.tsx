"use client";

import { useMDXComponent } from "@content-collections/mdx/react";
import Link from "next/link";
import type * as React from "react";
import type { NpmCommands } from "types/unist";
import { Callout } from "@/components/callout";
import { CodeBlockCommand } from "@/components/code-block-command";
import { CodeBlockWrapper } from "@/components/code-block-wrapper";
import { CodeTabs } from "@/components/code-tabs";
import { ComponentPreview } from "@/components/component-preview";
import { ComponentsList } from "@/components/components-list";
import { CopyButton } from "@/components/copy-button";
import { ScrollablePre } from "@/components/scrollable-pre";
import { cn } from "@/lib/utils";
import { useOverflow } from "@/registry/default/hooks/use-overflow";
import { TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs";

const LINK_CLASS = "font-medium underline underline-offset-4";

/** Takes a tab stop while the table is wider than the page. */
const ScrollableTable = ({ className, ...props }: React.ComponentProps<"table">) => {
  const { isOverflowing, ref } = useOverflow<HTMLDivElement>();

  return (
    <div
      className="my-6 w-full overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring"
      ref={ref}
      // oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex -- a scroll container needs a tab stop to scroll by keyboard
      tabIndex={isOverflowing ? 0 : undefined}
    >
      <table
        className={cn("w-full text-sm [&_tbody_tr:last-child]:border-b-0", className)}
        {...props}
      />
    </div>
  );
};

const components = {
  Callout,
  CodeBlockWrapper,
  CodeTabs,
  ComponentPreview,
  ComponentsList,
  Step: ({ className, children, ...props }: React.ComponentProps<"h3">) => (
    <h3
      className={cn(
        "mt-8 scroll-m-32 text-balance font-heading font-medium text-lg tracking-tight",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  ),
  Steps: ({ className, ...props }: React.ComponentProps<"div">) => (
    <div
      className={cn(
        "[&>h3]:step steps mb-12 [counter-reset:step] md:ml-4 md:border-l md:pl-8",
        className,
      )}
      {...props}
    />
  ),
  TabsContent,
  TabsList,
  TabsTrigger,
  a: ({ className, children, href, ...props }: React.ComponentProps<"a">) => {
    const linkClassName = cn(LINK_CLASS, className);

    // Root-relative hrefs need the basePath, which next/link applies for us.
    if (href?.startsWith("/") && !href.startsWith("//")) {
      return (
        <Link unstable_dynamicOnHover className={linkClassName} href={href} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <a className={linkClassName} href={href} {...props}>
        {children}
      </a>
    );
  },
  blockquote: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <blockquote className={cn("mt-6 border-l-2 pl-6 italic", className)} {...props} />
  ),
  code: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => {
    if (typeof props.children === "string") {
      return (
        <code
          className={cn(
            "relative break-words rounded-md bg-muted px-[0.3rem] py-[0.2rem] font-mono text-[0.8rem] outline-none",
            className,
          )}
          {...props}
        />
      );
    }

    return <code className={cn(className)} {...props} />;
  },
  figcaption: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <figcaption
      className={cn(
        "flex items-center gap-2 text-code-foreground [&_svg]:size-4 [&_svg]:text-code-foreground [&_svg]:opacity-70",
        className,
      )}
      {...props}
    />
  ),
  figure: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <figure className={cn(className)} {...props} />
  ),
  h1: ({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h1
      className={cn(
        "mt-2 scroll-m-28 text-balance font-bold font-heading text-3xl tracking-tight",
        className,
      )}
      {...props}
    >
      {children}
    </h1>
  ),
  h2: ({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h2
      className={cn(
        "[&+.steps]:!mt-0 [&+.steps>h3]:!mt-4 [&+h3]:!mt-6 [&+p]:!mt-4 mt-10 scroll-m-28 text-balance font-heading font-medium text-xl tracking-tight first:mt-0 lg:mt-12",
        className,
      )}
      {...props}
    >
      {children}
    </h2>
  ),
  h3: ({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h3
      className={cn(
        "[&+p]:!mt-4 mt-12 scroll-m-28 text-balance font-heading font-medium text-lg tracking-tight",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  ),
  h4: ({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h4
      className={cn(
        "mt-8 scroll-m-28 text-balance font-heading font-medium text-base tracking-tight",
        className,
      )}
      {...props}
    >
      {children}
    </h4>
  ),
  h5: ({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h5
      className={cn(
        "mt-8 scroll-m-28 text-balance font-medium text-base tracking-tight",
        className,
      )}
      {...props}
    >
      {children}
    </h5>
  ),
  h6: ({ className, children, ...props }: React.HTMLAttributes<HTMLHeadingElement>) => (
    <h6
      className={cn(
        "mt-8 scroll-m-28 text-balance font-medium text-base tracking-tight",
        className,
      )}
      {...props}
    >
      {children}
    </h6>
  ),
  hr: ({ ...props }: React.HTMLAttributes<HTMLHRElement>) => (
    <hr className="my-4 md:my-8" {...props} />
  ),
  li: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <li className={cn("mt-2", className)} {...props} />
  ),
  ol: ({ className, ...props }: React.HTMLAttributes<HTMLOListElement>) => (
    <ol className={cn("my-6 ml-6 list-decimal", className)} {...props} />
  ),
  p: ({ className, ...props }: React.HTMLAttributes<HTMLParagraphElement>) => (
    <p
      className={cn("text-pretty leading-relaxed [&:not(:first-child)]:mt-6", className)}
      {...props}
    />
  ),
  pre: ({
    className,
    __rawString__,
    __npmCommand__,
    __yarnCommand__,
    __pnpmCommand__,
    __bunCommand__,
    __withMeta__,
    children,
    ...props
  }: React.HTMLAttributes<HTMLPreElement> & {
    __rawString__?: string;
    __withMeta__?: boolean;
  } & NpmCommands) => {
    const isNpmCommand = __npmCommand__ && __yarnCommand__ && __pnpmCommand__ && __bunCommand__;

    if (isNpmCommand) {
      return (
        <CodeBlockCommand
          __bunCommand__={__bunCommand__}
          __npmCommand__={__npmCommand__}
          __pnpmCommand__={__pnpmCommand__}
          __yarnCommand__={__yarnCommand__}
        />
      );
    }

    return (
      <ScrollablePre
        className={cn(
          "no-scrollbar min-w-0 overflow-x-auto overflow-y-auto overscroll-y-auto overscroll-x-contain py-3.5 pr-12 pl-4 outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset has-[[data-slot=tabs]]:p-0 has-[[data-highlighted-line]]:pl-0 has-[[data-line-numbers]]:pl-0",
          className,
        )}
        {...props}
      >
        {__rawString__ && <CopyButton value={__rawString__} />}
        {children}
      </ScrollablePre>
    );
  },
  strong: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => (
    <strong className={cn("font-medium", className)} {...props} />
  ),
  table: ScrollableTable,
  td: ({ className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <td
      className={cn(
        "px-4 py-2 text-left align-top leading-relaxed first:whitespace-nowrap last:min-w-56 [&[align=center]]:text-center [&[align=right]]:text-right",
        className,
      )}
      {...props}
    />
  ),
  th: ({ className, ...props }: React.HTMLAttributes<HTMLTableCellElement>) => (
    <th
      className={cn(
        "whitespace-nowrap px-4 py-2 text-left font-medium [&[align=center]]:text-center [&[align=right]]:text-right",
        className,
      )}
      {...props}
    />
  ),
  tr: ({ className, ...props }: React.HTMLAttributes<HTMLTableRowElement>) => (
    <tr className={cn("m-0 border-b", className)} {...props} />
  ),
  ul: ({ className, ...props }: React.HTMLAttributes<HTMLUListElement>) => (
    <ul className={cn("my-6 ml-6 list-disc", className)} {...props} />
  ),
};

interface MdxProps {
  code: string;
}

export function Mdx({ code }: MdxProps) {
  const Component = useMDXComponent(code);

  return (
    <div className="mdx">
      {/* oxlint-disable-next-line react/static-components -- useMDXComponent compiles the MDX source into a component at runtime; that is the library's API, and it memoises on `code` itself */}
      <Component components={components} />
    </div>
  );
}
