import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/registry/default/ui/accordion";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/registry/default/ui/card";

export default function AccordionCard() {
  return (
    <Card className="w-full max-w-lg">
      <CardHeader>
        <CardTitle>Billing questions</CardTitle>
        <CardDescription>Trials, client access and cancelling.</CardDescription>
      </CardHeader>
      <CardContent>
        <Accordion collapsible defaultValue="trial" type="single">
          <AccordionItem value="trial">
            <AccordionTrigger>What happens when my trial ends?</AccordionTrigger>
            <AccordionContent>
              Your projects become read-only until you pick a plan. Nothing is deleted, and we don’t
              ask for a card up front.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="clients">
            <AccordionTrigger>Do clients need an account?</AccordionTrigger>
            <AccordionContent>
              No. They open the link you send, leave comments and approve files from there.
            </AccordionContent>
          </AccordionItem>
          <AccordionItem value="cancel">
            <AccordionTrigger>Can I cancel at any time?</AccordionTrigger>
            <AccordionContent>
              Yes, from Billing. You keep access until the end of the month you’ve paid for.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
