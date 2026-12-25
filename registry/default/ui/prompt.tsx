"use client";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import type { ComponentProps, HTMLAttributes, ReactElement } from "react";

import { cn } from "cn";
import { Button } from "@/registry/default/ui/button";

/**
 * This component is based on the [Base UI Alert Dialog](https://base-ui.com/react/components/alert-dialog) primitives.
 */
const { Root } = AlertDialogPrimitive;

const Trigger = ({
  asChild,
  children,
  ...props
}: AlertDialogPrimitive.Trigger.Props & {
  asChild?: boolean;
}) => {
  if (asChild) {
    return <AlertDialogPrimitive.Trigger render={children as ReactElement} {...props} />;
  }

  return <AlertDialogPrimitive.Trigger {...props}>{children}</AlertDialogPrimitive.Trigger>;
};

const Portal = ({ ...props }: AlertDialogPrimitive.Portal.Props) => (
  <AlertDialogPrimitive.Portal {...props} />
);

const Overlay = ({ className, ...props }: ComponentProps<typeof AlertDialogPrimitive.Backdrop>) => (
  <AlertDialogPrimitive.Backdrop
    className={cn(
      "fixed inset-0 z-50 bg-overlay backdrop-blur-[10px] transition-opacity duration-200 ease-enter data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-150",
      className,
    )}
    {...props}
  />
);

const Title = ({ className, ...props }: ComponentProps<typeof AlertDialogPrimitive.Title>) => (
  <AlertDialogPrimitive.Title className={cn("font-semibold text-lg", className)} {...props} />
);

const Content = ({ className, ...props }: ComponentProps<typeof AlertDialogPrimitive.Popup>) => (
  <Portal>
    <Overlay />
    <AlertDialogPrimitive.Popup
      className={cn(
        "fixed top-[50%] left-[50%] z-50 grid max-h-[calc(100dvh-2rem)] w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 p-4 overflow-y-auto overscroll-contain sm:max-w-lg rounded-2xl bg-popover text-popover-foreground shadow-lg ring-1 ring-foreground/10 transition-[opacity,scale,filter] duration-200 data-nested-dialog-open:scale-[0.97] data-nested-dialog-open:brightness-90 ease-enter data-starting-style:scale-95 data-ending-style:scale-95 data-starting-style:opacity-0 data-ending-style:opacity-0 data-ending-style:duration-150",
        className,
      )}
      {...props}
    />
  </Portal>
);

const Description = ({
  className,
  ...props
}: ComponentProps<typeof AlertDialogPrimitive.Description>) => (
  <AlertDialogPrimitive.Description className={cn(className)} {...props} />
);

const Action = ({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof AlertDialogPrimitive.Close>, "render">) => (
  <AlertDialogPrimitive.Close
    className={cn(className)}
    render={<Button variant="destructive">{children}</Button>}
    {...props}
  />
);

const Cancel = ({
  className,
  children,
  ...props
}: Omit<ComponentProps<typeof AlertDialogPrimitive.Close>, "render">) => (
  <AlertDialogPrimitive.Close
    className={cn(className)}
    render={<Button variant="secondary">{children}</Button>}
    {...props}
  />
);

/**
 * This component is based on the `div` element and supports all of its props
 */
const Header = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("flex flex-col space-y-2 text-center", className)} {...props} />
);

/**
 * This component is based on the `div` element and supports all of its props
 */
const Footer = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div
    className={cn("mt-4 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", className)}
    {...props}
  />
);

const Prompt = Object.assign(Root, {
  Action,
  Cancel,
  Content,
  Description,
  Footer,
  Header,
  Title,
  Trigger,
});

export { Prompt };
