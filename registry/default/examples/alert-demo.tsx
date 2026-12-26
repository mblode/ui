import { CheckCircle2Icon, CircleInfoIcon } from "blode-icons-react";
import { Alert, AlertDescription, AlertTitle } from "@/registry/default/ui/alert";

export default function AlertDemo() {
  return (
    <div className="grid w-full max-w-md items-start gap-4">
      <Alert>
        <CheckCircle2Icon />
        <AlertTitle>Invoice 1042 paid</AlertTitle>
        <AlertDescription>Northwind paid $4,200 by card.</AlertDescription>
      </Alert>
      <Alert>
        <CircleInfoIcon />
        <AlertTitle>Your card expires in March</AlertTitle>
        <AlertDescription>Add a new one to keep sending invoices.</AlertDescription>
      </Alert>
    </div>
  );
}
