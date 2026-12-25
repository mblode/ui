"use client";

import { Calendar, CheckCircle2Icon, ChevronsUpDown, FolderIcon } from "blode-icons-react";
import Link from "next/link";
import type React from "react";
import { Fragment, useState } from "react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/default/ui/accordion";
import { Alert, AlertDescription, AlertTitle } from "@/registry/default/ui/alert";
import { Avatar, AvatarFallback, AvatarGroup } from "@/registry/default/ui/avatar";
import { Badge } from "@/registry/default/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/registry/default/ui/breadcrumb";
import { Button } from "@/registry/default/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/registry/default/ui/card";
import { Checkbox } from "@/registry/default/ui/checkbox";
import { CheckboxGroup, CheckboxGroupLabel } from "@/registry/default/ui/checkbox-group";
import { CircularProgress } from "@/registry/default/ui/circular-progress";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/registry/default/ui/collapsible";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/registry/default/ui/command";
import { CurrencyInput } from "@/registry/default/ui/currency-input";
import {
  Empty,
  EmptyContent,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/default/ui/empty";
import { Field, FieldDescription, FieldLabel } from "@/registry/default/ui/field";
import { Input } from "@/registry/default/ui/input";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemTitle,
} from "@/registry/default/ui/item";
import { Kbd, KbdGroup } from "@/registry/default/ui/kbd";
import { Label } from "@/registry/default/ui/label";
import { MultiCombobox } from "@/registry/default/ui/multi-combobox";
import type { MultiComboboxOption } from "@/registry/default/ui/multi-combobox";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/registry/default/ui/navigation-menu";
import {
  Step,
  StepIndicator,
  StepLabel,
  StepSeparator,
  Stepper,
} from "@/registry/default/ui/stepper";
import { Prompt } from "@/registry/default/ui/prompt";
import { ScrollArea } from "@/registry/default/ui/scroll-area";
import { Separator } from "@/registry/default/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs";

function AccordionShowcase() {
  return (
    <Accordion className="w-64" defaultValue={["card"]}>
      <AccordionItem value="card">
        <AccordionTrigger>Can a client pay by card?</AccordionTrigger>
        <AccordionContent>
          Yes. Every invoice carries a card link, and the money lands in two days.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}

function AlertShowcase() {
  return (
    <Alert className="w-72">
      <CheckCircle2Icon />
      <AlertTitle>Invoice 1042 paid</AlertTitle>
      <AlertDescription>Northwind paid $4,200 by card.</AlertDescription>
    </Alert>
  );
}

function AvatarShowcase() {
  return (
    <>
      <span className="sr-only">Ada Whitfield, Bo Nakamura and Cleo Marsh</span>
      <AvatarGroup aria-hidden="true">
        {["AW", "BN", "CM"].map((initials) => (
          <Avatar key={initials} size="lg">
            <AvatarFallback>{initials}</AvatarFallback>
          </Avatar>
        ))}
      </AvatarGroup>
    </>
  );
}

function BadgeShowcase() {
  return (
    <div className="flex gap-2">
      <Badge>In review</Badge>
      <Badge variant="secondary">Draft</Badge>
    </div>
  );
}

function BreadcrumbShowcase() {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/docs">Home</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbLink asChild>
            <Link href="/docs/components">Components</Link>
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem>
          <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function CardShowcase() {
  return (
    <Card className="w-64">
      <CardHeader>
        <CardTitle>Northwind redesign</CardTitle>
        <CardDescription>New site, launching on 2 April.</CardDescription>
      </CardHeader>
    </Card>
  );
}

function CheckboxShowcase() {
  return (
    <Field className="w-auto" orientation="horizontal">
      <Checkbox defaultChecked id="sc-checkbox" />
      <Label htmlFor="sc-checkbox">Send me a copy</Label>
    </Field>
  );
}

function CheckboxGroupShowcase() {
  return (
    <CheckboxGroup className="w-auto" defaultValue={["invoices"]}>
      <CheckboxGroupLabel>Email me about</CheckboxGroupLabel>
      <div className="flex items-center gap-2 text-sm">
        <Checkbox id="sc-cg-invoices" value="invoices" />
        <label htmlFor="sc-cg-invoices">Paid invoices</label>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <Checkbox id="sc-cg-comments" value="comments" />
        <label htmlFor="sc-cg-comments">New comments</label>
      </div>
    </CheckboxGroup>
  );
}

function CircularProgressShowcase() {
  return <CircularProgress className="size-24" value={66} />;
}

function CollapsibleShowcase() {
  const [open, setOpen] = useState(true);

  return (
    <Collapsible className="flex w-60 flex-col gap-2" onOpenChange={setOpen} open={open}>
      <div className="flex items-center justify-between gap-4">
        <h4 className="font-semibold text-sm">Launch support</h4>
        <CollapsibleTrigger render={<Button className="size-8" size="icon" variant="ghost" />}>
          <ChevronsUpDown />
          <span className="sr-only">Toggle</span>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="rounded-md border px-4 py-2 text-muted-foreground text-sm">
        3 h at $120, billed with invoice 1042
      </CollapsibleContent>
    </Collapsible>
  );
}

function CommandShowcase() {
  return (
    <Command className="w-64 rounded-lg border">
      <CommandInput placeholder="Search…" />
      <CommandList>
        <CommandEmpty>No results.</CommandEmpty>
        <CommandGroup heading="Suggestions">
          <CommandItem>
            <Calendar />
            <span>Open the calendar</span>
          </CommandItem>
          <CommandItem>
            <FolderIcon />
            <span>Find a project</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </Command>
  );
}

function CurrencyInputShowcase() {
  const [value, setValue] = useState<string | undefined>("29.00");

  return (
    <Field className="w-64">
      <FieldLabel htmlFor="sc-currency">Monthly price</FieldLabel>
      <CurrencyInput
        decimalsLimit={2}
        id="sc-currency"
        onValueChange={(next) => setValue(next)}
        prefix="$"
        value={value}
      />
    </Field>
  );
}

function EmptyShowcase() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia variant="icon">
          <FolderIcon />
        </EmptyMedia>
        <EmptyTitle>No projects yet</EmptyTitle>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">Create project</Button>
      </EmptyContent>
    </Empty>
  );
}

function FieldShowcase() {
  return (
    <Field className="w-64">
      <FieldLabel htmlFor="sc-field">Client name</FieldLabel>
      <Input id="sc-field" placeholder="Fern & Co" />
      <FieldDescription>Shown on every invoice.</FieldDescription>
    </Field>
  );
}

function ItemShowcase() {
  return (
    <Item className="w-64" variant="outline">
      <ItemContent>
        <ItemTitle>Homepage brief</ItemTitle>
        <ItemDescription>Cleo edited it an hour ago.</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button size="sm" variant="outline">
          Open
        </Button>
      </ItemActions>
    </Item>
  );
}

function KbdShowcase() {
  return (
    <KbdGroup>
      <Kbd>Ctrl</Kbd>
      <span>+</span>
      <Kbd>B</Kbd>
    </KbdGroup>
  );
}

const PROJECT_TEAM: MultiComboboxOption[] = [
  { id: "ada", label: "Ada Whitfield" },
  { id: "bo", label: "Bo Nakamura" },
  { id: "cleo", label: "Cleo Marsh" },
  { id: "dev", label: "Dev Anand" },
];

function MultiComboboxShowcase() {
  return (
    <div className="w-64">
      <MultiCombobox options={PROJECT_TEAM} placeholder="Add people…" />
    </div>
  );
}

function NavigationMenuShowcase() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuTrigger>Work</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="w-56 p-1">
              <li>
                <NavigationMenuLink render={<Link href="#" />}>Projects</NavigationMenuLink>
              </li>
              <li>
                <NavigationMenuLink render={<Link href="#" />}>Invoices</NavigationMenuLink>
              </li>
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink className={navigationMenuTriggerStyle()} render={<Link href="#" />}>
            Clients
          </NavigationMenuLink>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

function StepperShowcase() {
  const [step, setStep] = useState(1);

  return (
    <div className="flex w-72 max-w-full flex-col gap-5">
      <Stepper aria-label="Project stage" className="gap-3" value={step}>
        {STAGES.map((stage) => (
          <Step key={stage}>
            <StepIndicator />
            <StepLabel className="sr-only">{stage}</StepLabel>
            <StepSeparator />
          </Step>
        ))}
      </Stepper>
      <div className="flex items-center justify-between gap-2">
        <span className="font-medium text-sm">{STAGES[step]}</span>
        <div className="flex gap-2">
          <Button
            disabled={step === 0}
            onClick={() => setStep(step - 1)}
            size="sm"
            variant="outline"
          >
            Back
          </Button>
          <Button disabled={step === STAGES.length - 1} onClick={() => setStep(step + 1)} size="sm">
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

function PromptShowcase() {
  return (
    <Prompt>
      <Prompt.Trigger asChild>
        <Button variant="destructive">Delete workspace</Button>
      </Prompt.Trigger>
      <Prompt.Content>
        <Prompt.Header>
          <Prompt.Title>Delete workspace?</Prompt.Title>
          <Prompt.Description>This action cannot be undone.</Prompt.Description>
        </Prompt.Header>
        <Prompt.Footer>
          <Prompt.Cancel>Cancel</Prompt.Cancel>
          <Prompt.Action>Delete workspace</Prompt.Action>
        </Prompt.Footer>
      </Prompt.Content>
    </Prompt>
  );
}

const STAGES = ["Brief", "Design", "Build", "Launch"];

const SCROLL_TAGS = ["Homepage", "Pricing", "About", "Journal", "Contact", "Careers"];

function ScrollAreaShowcase() {
  return (
    <ScrollArea className="h-40 w-44 rounded-md border">
      <div className="p-4">
        <h4 className="mb-2 font-medium text-sm leading-none">Sitemap</h4>
        {SCROLL_TAGS.map((tag) => (
          <Fragment key={tag}>
            <div className="text-sm">{tag}</div>
            <Separator className="my-2" />
          </Fragment>
        ))}
      </div>
    </ScrollArea>
  );
}

function TableShowcase() {
  return (
    <Table className="w-64">
      <TableHeader>
        <TableRow>
          <TableHead>Invoice</TableHead>
          <TableHead className="text-right">Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell className="font-medium">1042</TableCell>
          <TableCell className="text-right">$4,200.00</TableCell>
        </TableRow>
        <TableRow>
          <TableCell className="font-medium">1041</TableCell>
          <TableCell className="text-right">$1,860.00</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

function TabsShowcase() {
  return (
    <Tabs className="w-64" defaultValue="overview">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="files">Files</TabsTrigger>
      </TabsList>
      <TabsContent className="pt-3 text-muted-foreground text-sm" value="overview">
        3 of 5 tasks done. Launches on 2 April.
      </TabsContent>
      <TabsContent className="pt-3 text-muted-foreground text-sm" value="files">
        14 files, last edited an hour ago.
      </TabsContent>
    </Tabs>
  );
}

// Showcase-only minimal demos, keyed by component slug. These override the
// busier canonical `*-demo` examples in the home grid without changing the
// demos used on the docs pages. Components not listed here already render a
// single, minimal instance, so they reuse their canonical demo.
export const showcaseDemos: Record<string, React.ComponentType> = {
  accordion: AccordionShowcase,
  alert: AlertShowcase,
  avatar: AvatarShowcase,
  badge: BadgeShowcase,
  breadcrumb: BreadcrumbShowcase,
  card: CardShowcase,
  checkbox: CheckboxShowcase,
  "checkbox-group": CheckboxGroupShowcase,
  "circular-progress": CircularProgressShowcase,
  collapsible: CollapsibleShowcase,
  command: CommandShowcase,
  "currency-input": CurrencyInputShowcase,
  empty: EmptyShowcase,
  field: FieldShowcase,
  item: ItemShowcase,
  kbd: KbdShowcase,
  "multi-combobox": MultiComboboxShowcase,
  "navigation-menu": NavigationMenuShowcase,
  prompt: PromptShowcase,
  "scroll-area": ScrollAreaShowcase,
  stepper: StepperShowcase,
  table: TableShowcase,
  tabs: TabsShowcase,
};
