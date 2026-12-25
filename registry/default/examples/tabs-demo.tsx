import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/registry/default/ui/tabs";

const tabs = [
  {
    label: "Overview",
    rows: [
      ["Launch", "2 April"],
      ["Budget used", "62 of 90 hours"],
      ["Waiting on", "Ada, for the sitemap"],
    ],
    value: "overview",
  },
  {
    label: "Files",
    rows: [
      ["Homepage brief", "Approved"],
      ["Sitemap", "Changes requested"],
      ["Tone of voice", "Draft"],
    ],
    value: "files",
  },
  {
    label: "Time",
    rows: [
      ["Dev Anand", "34 hours"],
      ["Cleo Marsh", "21 hours"],
      ["Bo Nakamura", "7 hours"],
    ],
    value: "time",
  },
];

export const TabsDemo = () => (
  <Tabs className="w-full max-w-md gap-4" defaultValue="overview">
    <TabsList>
      {tabs.map(({ label, value }) => (
        <TabsTrigger key={value} value={value}>
          {label}
        </TabsTrigger>
      ))}
    </TabsList>
    {tabs.map(({ rows, value }) => (
      <TabsContent key={value} value={value}>
        <dl className="divide-y rounded-xl bg-card px-4 ring-1 ring-foreground/10">
          {rows.map(([term, detail]) => (
            <div className="flex justify-between gap-4 py-3" key={term}>
              <dt className="font-medium">{term}</dt>
              <dd className="text-right text-muted-foreground">{detail}</dd>
            </div>
          ))}
        </dl>
      </TabsContent>
    ))}
  </Tabs>
);
