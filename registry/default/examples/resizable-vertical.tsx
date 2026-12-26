import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/registry/default/ui/resizable";

export const ResizableVertical = () => (
  <ResizablePanelGroup className="min-h-[240px] max-w-sm rounded-lg border" orientation="vertical">
    <ResizablePanel defaultSize="60%">
      <div className="flex h-full items-center justify-center p-6 text-sm">Invoice preview</div>
    </ResizablePanel>
    <ResizableHandle withHandle />
    <ResizablePanel defaultSize="40%">
      <div className="flex h-full items-center justify-center p-6 text-sm">Comments</div>
    </ResizablePanel>
  </ResizablePanelGroup>
);
