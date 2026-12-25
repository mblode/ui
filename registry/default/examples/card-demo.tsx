import { Badge } from "@/registry/default/ui/badge";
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

const details = [
  { label: "Client", value: "Northwind" },
  { label: "Due", value: "14 March" },
  { label: "Amount", value: "$4,200.00" },
];

export default function CardDemo() {
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Invoice 1042</CardTitle>
        <CardDescription>Sent on 14 February. Opened twice.</CardDescription>
        <CardAction>
          <Badge variant="secondary">Awaiting payment</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <dl className="grid gap-2">
          {details.map(({ label, value }) => (
            <div className="flex justify-between gap-4" key={label}>
              <dt className="text-muted-foreground">{label}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button size="sm" variant="ghost">
          Mark as paid
        </Button>
        <Button size="sm">Send reminder</Button>
      </CardFooter>
    </Card>
  );
}
