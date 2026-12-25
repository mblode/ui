"use client";

import { MinusIcon, PlusIcon } from "blode-icons-react";
import { useState } from "react";

import { Button } from "@/registry/default/ui/button";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/registry/default/ui/drawer";

const STEP = 2;
const MIN = 10;
const MAX = 40;

/** Hours logged in each of the last eight weeks, oldest first. */
const weeks = [18, 24, 31, 22, 27, 36, 29, 25];

export const DrawerDemo = () => {
  const [open, setOpen] = useState(false);
  const [saved, setSaved] = useState(28);
  const [budget, setBudget] = useState(saved);

  const over = weeks.filter((hours) => hours > budget).length;

  const handleOpenChange = (nextOpen: boolean) => {
    setOpen(nextOpen);
    // Closing without saving drops the change, so reopening shows the real budget.
    if (nextOpen) {
      setBudget(saved);
    }
  };

  const handleSave = () => {
    setSaved(budget);
    setOpen(false);
  };

  return (
    <Drawer onOpenChange={handleOpenChange} open={open}>
      <DrawerTrigger render={<Button variant="outline" />}>
        Budget: {saved} hours a week
      </DrawerTrigger>
      <DrawerContent>
        <div className="mx-auto w-full max-w-sm">
          <DrawerHeader>
            <DrawerTitle>Weekly budget</DrawerTitle>
            <DrawerDescription>We’ll warn you when Northwind goes over it.</DrawerDescription>
          </DrawerHeader>
          <div className="px-4 pt-2 pb-4">
            <div className="flex items-center justify-between">
              <Button
                aria-label="Lower the budget"
                disabled={budget <= MIN}
                onClick={() => setBudget(budget - STEP)}
                size="icon"
                variant="outline"
              >
                <MinusIcon />
              </Button>
              <output aria-live="polite" className="text-center">
                <span className="block font-semibold text-6xl tabular-nums tracking-tight">
                  {budget}
                </span>
                <span className="text-muted-foreground text-sm">hours</span>
              </output>
              <Button
                aria-label="Raise the budget"
                disabled={budget >= MAX}
                onClick={() => setBudget(budget + STEP)}
                size="icon"
                variant="outline"
              >
                <PlusIcon />
              </Button>
            </div>
            <div aria-hidden="true" className="relative mt-8 flex h-24 items-end gap-2">
              {weeks.map((hours, index) => (
                <div
                  className={`flex-1 rounded-sm transition-colors ${hours > budget ? "bg-primary" : "bg-foreground/15"}`}
                  key={index}
                  style={{ height: `${(hours / MAX) * 100}%` }}
                />
              ))}
              <div
                className="absolute inset-x-0 border-foreground/40 border-t border-dashed transition-[bottom] duration-200 ease-move"
                style={{ bottom: `${(budget / MAX) * 100}%` }}
              />
            </div>
            <p className="mt-4 text-center text-muted-foreground text-sm">
              {over === 0
                ? "None of the last 8 weeks went over this."
                : `${over} of the last 8 weeks went over this.`}
            </p>
          </div>
          <DrawerFooter>
            <Button onClick={handleSave}>Set budget</Button>
            <DrawerClose render={<Button variant="outline" />}>Cancel</DrawerClose>
          </DrawerFooter>
        </div>
      </DrawerContent>
    </Drawer>
  );
};
