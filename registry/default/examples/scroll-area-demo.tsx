import { ScrollArea } from "@/registry/default/ui/scroll-area";

const activity = [
  { detail: "Ada approved Homepage brief", time: "9:41 am" },
  { detail: "Cleo commented on Sitemap", time: "9:12 am" },
  { detail: "Dev uploaded 4 photos", time: "Yesterday" },
  { detail: "Invoice 1042 was opened", time: "Yesterday" },
  { detail: "Bo joined the project", time: "Monday" },
  { detail: "Esme moved the launch to 2 April", time: "Monday" },
  { detail: "Ada asked for changes on Sitemap", time: "28 Feb" },
  { detail: "Dev logged 6 hours", time: "27 Feb" },
  { detail: "Invoice 1038 was sent", time: "26 Feb" },
  { detail: "Cleo created Tone of voice", time: "25 Feb" },
  { detail: "Esme created the project", time: "24 Feb" },
];

export const ScrollAreaDemo = () => (
  <ScrollArea
    aria-label="Project activity"
    className="h-72 w-full max-w-sm rounded-xl bg-card ring-1 ring-foreground/10"
  >
    <ul className="divide-y px-4">
      {activity.map(({ detail, time }) => (
        <li className="flex items-baseline justify-between gap-4 py-3 text-sm" key={detail}>
          <span>{detail}</span>
          <span className="shrink-0 text-muted-foreground">{time}</span>
        </li>
      ))}
    </ul>
  </ScrollArea>
);
