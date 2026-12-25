import { Button } from "@/registry/default/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/registry/default/ui/sheet";

const SHEET_SIDES = ["top", "right", "bottom", "left"] as const;

const terms = [
  "We’ll design and build a five-page site. Copywriting and photography are yours to supply.",
  "You’ll see work every Friday. Two rounds of changes are included at each stage.",
  "A third of the fee is due before we start, a third when you approve the design and the rest at launch.",
  "Invoices are due in 14 days. Work pauses if one is more than 30 days late.",
  "Everything we make for you becomes yours when the last invoice is paid.",
  "Either of us can end the project with 14 days’ notice. You pay for the work done up to then.",
];

export default function SheetSide() {
  return (
    <div className="flex flex-wrap gap-2">
      {SHEET_SIDES.map((side) => (
        <Sheet key={side}>
          <SheetTrigger render={<Button className="capitalize" variant="outline" />}>
            {side}
          </SheetTrigger>
          <SheetContent
            className="data-[side=bottom]:max-h-[50vh] data-[side=top]:max-h-[50vh]"
            side={side}
          >
            <SheetHeader>
              <SheetTitle>Terms of work</SheetTitle>
              <SheetDescription>Northwind redesign, sent to Ada on 24 February.</SheetDescription>
            </SheetHeader>
            <div className="no-scrollbar overflow-y-auto px-4">
              {terms.map((term) => (
                <p className="mb-4 text-sm leading-relaxed" key={term}>
                  {term}
                </p>
              ))}
            </div>
            <SheetFooter>
              <Button>Accept terms</Button>
              <SheetClose render={<Button variant="outline" />}>Close</SheetClose>
            </SheetFooter>
          </SheetContent>
        </Sheet>
      ))}
    </div>
  );
}
