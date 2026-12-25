import { Status } from "@/registry/default/ui/status";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/registry/default/ui/table";

const invoices = [
  { amount: 4200, client: "Northwind", number: "1042", status: "Due 14 March", variant: "neutral" },
  { amount: 1850, client: "Lumen Labs", number: "1041", status: "Paid", variant: "success" },
  {
    amount: 960,
    client: "Fern & Co",
    number: "1038",
    status: "6 days late",
    variant: "destructive",
  },
  { amount: 12_400, client: "Halyard", number: "1036", status: "Paid", variant: "success" },
] as const;

const total = invoices.reduce((sum, { amount }) => sum + amount, 0);

const formatAmount = (amount: number) =>
  amount.toLocaleString("en-US", { currency: "USD", style: "currency" });

export const TableDemo = () => (
  <Table>
    <TableCaption>Invoices sent since 1 February</TableCaption>
    <TableHeader>
      <TableRow>
        <TableHead>Invoice</TableHead>
        <TableHead>Client</TableHead>
        <TableHead>Status</TableHead>
        <TableHead className="text-right">Amount</TableHead>
      </TableRow>
    </TableHeader>
    <TableBody>
      {invoices.map(({ amount, client, number, status, variant }) => (
        <TableRow key={number}>
          <TableCell className="tabular-figures">{number}</TableCell>
          <TableCell className="font-medium">{client}</TableCell>
          <TableCell>
            <Status variant={variant}>{status}</Status>
          </TableCell>
          <TableCell className="tabular-figures text-right">{formatAmount(amount)}</TableCell>
        </TableRow>
      ))}
    </TableBody>
    <TableFooter>
      <TableRow>
        <TableCell colSpan={3}>Total</TableCell>
        <TableCell className="tabular-figures text-right">{formatAmount(total)}</TableCell>
      </TableRow>
    </TableFooter>
  </Table>
);
