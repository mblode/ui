import { FileTextIcon, GlobeIcon, SearchIcon } from "blode-icons-react";

import {
  Trace,
  TraceCollapsible,
  TraceCollapsibleContent,
  TraceCollapsibleTrigger,
  TraceDescription,
  TraceIcon,
  TraceLine,
  TraceShimmer,
  TraceTitle,
} from "@/registry/default/ui/trace";

export default function TraceDemo() {
  return (
    <Trace className="max-w-sm">
      <TraceCollapsible defaultOpen>
        <TraceCollapsibleTrigger>
          <TraceLine>
            <TraceIcon>
              <SearchIcon />
            </TraceIcon>
            <TraceTitle>Searched the changelog</TraceTitle>
            <TraceDescription>3 results</TraceDescription>
          </TraceLine>
        </TraceCollapsibleTrigger>
        <TraceCollapsibleContent>
          <TraceLine>
            <TraceTitle>Version 2.4 release notes</TraceTitle>
          </TraceLine>
          <TraceLine>
            <TraceTitle>Moving from version 1 to version 2</TraceTitle>
          </TraceLine>
        </TraceCollapsibleContent>
      </TraceCollapsible>
      <TraceLine status="error">
        <TraceIcon>
          <GlobeIcon />
        </TraceIcon>
        <TraceTitle>Could not open the status page</TraceTitle>
      </TraceLine>
      <TraceLine status="running">
        <TraceIcon>
          <FileTextIcon />
        </TraceIcon>
        <TraceTitle>
          <TraceShimmer>Writing the summary</TraceShimmer>
        </TraceTitle>
      </TraceLine>
    </Trace>
  );
}
