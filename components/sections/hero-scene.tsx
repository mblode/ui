"use client";

import { CheckIcon } from "blode-icons-react";
import * as React from "react";

import { ThemePicker, useLandingTheme } from "@/components/sections/landing-theme";
import { Avatar, AvatarFallback, AvatarGroup } from "@/registry/default/ui/avatar";
import { Button } from "@/registry/default/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card";
import { Checkbox } from "@/registry/default/ui/checkbox";
import { IconSwap } from "@/registry/default/ui/icon-swap";
import { Progress } from "@/registry/default/ui/progress";
import { Slider } from "@/registry/default/ui/slider";
import { Status } from "@/registry/default/ui/status";
import { Switch } from "@/registry/default/ui/switch";

const money = new Intl.NumberFormat("en-US", {
  currency: "USD",
  maximumFractionDigits: 0,
  style: "currency",
});

const LINES = [
  { amount: 2880, hours: "24 h", label: "Homepage redesign" },
  { amount: 960, hours: "8 h", label: "Brand guidelines" },
  { amount: 360, hours: "3 h", label: "Launch support" },
];
const INVOICE_TOTAL = LINES.reduce((sum, line) => sum + line.amount, 0);

type InvoiceState = "draft" | "sending" | "sent";

const INVOICE_STATUS = {
  draft: { label: "Draft", variant: "neutral" },
  sending: { label: "Sending", variant: "neutral" },
  sent: { label: "Sent", variant: "success" },
} as const;

function InvoiceCard() {
  const [state, setState] = React.useState<InvoiceState>("draft");

  React.useEffect(() => {
    if (state !== "sending") {
      return;
    }
    const timer = setTimeout(() => setState("sent"), 900);
    return () => clearTimeout(timer);
  }, [state]);

  const isSent = state === "sent";
  const status = INVOICE_STATUS[state];

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>Invoice 1042</CardTitle>
        <CardDescription>Northwind, due 14 April</CardDescription>
        <CardAction>
          <Status aria-live="polite" className="text-muted-foreground" variant={status.variant}>
            {status.label}
          </Status>
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1">
        <dl className="flex flex-col gap-2.5">
          {LINES.map((line) => (
            <div className="flex items-baseline gap-3" key={line.label}>
              <dt className="min-w-0 flex-1 truncate">
                {line.label} <span className="text-muted-foreground">{line.hours}</span>
              </dt>
              <dd className="tabular-figures">{money.format(line.amount)}</dd>
            </div>
          ))}
          <div className="mt-1 flex items-baseline gap-3 border-t pt-3 font-medium">
            <dt className="flex-1">Total</dt>
            <dd className="tabular-figures">{money.format(INVOICE_TOTAL)}</dd>
          </div>
        </dl>
      </CardContent>
      <CardFooter className="gap-2">
        <Button
          className="flex-1"
          loading={state === "sending"}
          onClick={() => setState(isSent ? "draft" : "sending")}
          size="sm"
          variant={isSent ? "outline" : "default"}
        >
          {isSent ? "Take back invoice" : "Send invoice"}
        </Button>
      </CardFooter>
    </Card>
  );
}

const TASKS = [
  { id: "copy", label: "Sign off the homepage copy" },
  { id: "forms", label: "Test the contact form" },
  { id: "redirects", label: "Map the old links" },
  { id: "analytics", label: "Switch on analytics" },
];

function LaunchCard() {
  const id = React.useId();
  const [done, setDone] = React.useState<string[]>(["copy", "forms"]);
  const isReady = done.length === TASKS.length;

  return (
    <Card className="min-w-0">
      <CardHeader>
        <CardTitle>Northwind launch</CardTitle>
        <CardDescription>Goes live on 2 April</CardDescription>
        <CardAction>
          <>
            <span className="sr-only">Ada Whitfield, Bo Nakamura and Cleo Marsh</span>
            <AvatarGroup aria-hidden="true">
              {["AW", "BN", "CM"].map((initials) => (
                <Avatar key={initials}>
                  <AvatarFallback>{initials}</AvatarFallback>
                </Avatar>
              ))}
            </AvatarGroup>
          </>
        </CardAction>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="-my-1.5 flex flex-col">
          {TASKS.map((task) => {
            const isDone = done.includes(task.id);
            return (
              <li key={task.id}>
                <label
                  className="flex cursor-pointer items-center gap-3 py-1.5 pointer-coarse:min-h-11"
                  htmlFor={`${id}-${task.id}`}
                >
                  <Checkbox
                    checked={isDone}
                    id={`${id}-${task.id}`}
                    onCheckedChange={(checked) =>
                      setDone((current) =>
                        checked === true
                          ? [...current, task.id]
                          : current.filter((item) => item !== task.id),
                      )
                    }
                  />
                  <span
                    className="transition-colors duration-200 data-done:text-muted-foreground"
                    data-done={isDone ? "" : undefined}
                  >
                    {task.label}
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </CardContent>
      <CardFooter className="min-h-[69px] gap-3">
        <Progress
          aria-label="Launch tasks"
          className="flex-1"
          max={TASKS.length}
          value={done.length}
        />
        <IconSwap
          icons={{
            count: (
              <span className="text-muted-foreground tabular-figures">
                {done.length}/{TASKS.length}
              </span>
            ),
            ready: <CheckIcon className="size-4 text-success" />,
          }}
          value={isReady ? "ready" : "count"}
        />
      </CardFooter>
    </Card>
  );
}

const HOURLY_RATE = 120;

function RetainerCard() {
  const id = React.useId();
  const [hours, setHours] = React.useState(28);

  return (
    <Card className="min-w-0 md:col-span-2 lg:col-span-1">
      <CardHeader>
        <CardTitle>Lumen Labs retainer</CardTitle>
        <CardDescription>{money.format(HOURLY_RATE)} an hour, billed monthly</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col justify-end gap-3">
        <p className="flex items-baseline gap-2">
          <span className="font-semibold text-3xl tracking-tight tabular-nums">
            {money.format(hours * HOURLY_RATE)}
          </span>
          <span className="text-muted-foreground">a month</span>
        </p>
        <Slider
          aria-label="Hours a month"
          max={80}
          min={8}
          onValueChange={([next]) => setHours(next)}
          step={4}
          value={[hours]}
        />
        <p className="text-muted-foreground">
          <span className="tabular-nums">{hours}</span> hours a month
        </p>
      </CardContent>
      <CardFooter className="min-h-[69px]">
        <label
          className="flex flex-1 cursor-pointer items-center justify-between gap-3"
          htmlFor={`${id}-rollover`}
        >
          Roll over unused hours
          <Switch defaultChecked id={`${id}-rollover`} />
        </label>
      </CardFooter>
    </Card>
  );
}

/**
 * The page's signature moment: a small working product, built only from the
 * registry. Everything in it is live, and the theme picker repaints it through
 * the same variables a project edits.
 */
export function HeroScene() {
  const { style } = useLandingTheme();

  return (
    <div className="flex flex-col gap-3" data-slot="hero-scene">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <p className="text-muted-foreground text-sm">
          Live components. Try them, then switch theme.
        </p>
        <ThemePicker className="flex-wrap" />
      </div>
      <div
        className="grid gap-3 rounded-2xl border bg-muted/50 p-3 text-foreground sm:gap-4 sm:p-4 md:grid-cols-2 lg:grid-cols-3"
        style={style}
      >
        <InvoiceCard />
        <LaunchCard />
        <RetainerCard />
      </div>
    </div>
  );
}
