import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/default/ui/resizable";

const files = ["Homepage brief", "Sitemap", "Tone of voice", "Launch plan"];

export default function ResizableDemo() {
  return (
    <ResizablePanelGroup
      className="h-64! max-w-lg rounded-xl bg-card text-sm ring-1 ring-foreground/10"
      orientation="horizontal"
    >
      <ResizablePanel defaultSize="35%" minSize="25%">
        <ul className="grid gap-1 p-2">
          {files.map((file, index) => (
            <li
              className={
                index === 0
                  ? "truncate rounded-md bg-muted px-2 py-1.5 font-medium"
                  : "truncate px-2 py-1.5"
              }
              key={file}
            >
              {file}
            </li>
          ))}
        </ul>
      </ResizablePanel>
      <ResizableHandle withHandle />
      <ResizablePanel defaultSize="65%" minSize="40%">
        <ResizablePanelGroup orientation="vertical">
          <ResizablePanel defaultSize="65%" minSize="30%">
            <div className="p-4">
              <div className="font-medium">Homepage brief</div>
              <p className="mt-1 text-muted-foreground">
                One page that says what Northwind sells, who it’s for and how to order.
              </p>
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel defaultSize="35%" minSize="20%">
            <div className="p-4">
              <div className="font-medium">1 comment</div>
              <p className="mt-1 text-muted-foreground">Cleo: Can ordering come first?</p>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </ResizablePanel>
    </ResizablePanelGroup>
  );
}
