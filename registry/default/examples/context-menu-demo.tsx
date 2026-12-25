import { FileTextIcon } from "blode-icons-react";
import {
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuShortcut,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from "@/registry/default/ui/context-menu";

export const ContextMenuDemo = () => (
  <ContextMenu>
    <ContextMenuTrigger className="flex w-full max-w-xs select-none items-center gap-3 rounded-xl bg-card p-4 text-sm ring-1 ring-foreground/10 data-popup-open:bg-muted">
      <FileTextIcon aria-hidden="true" className="size-5 shrink-0 text-muted-foreground" />
      <div className="min-w-0">
        <div className="truncate font-medium">Homepage brief</div>
        <div className="text-muted-foreground">
          <span className="pointer-coarse:hidden">Right-click for actions</span>
          <span className="pointer-coarse:inline hidden">Touch and hold for actions</span>
        </div>
      </div>
    </ContextMenuTrigger>
    <ContextMenuContent className="w-52">
      <ContextMenuGroup>
        <ContextMenuItem>
          Open
          <ContextMenuShortcut>⏎</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Copy link
          <ContextMenuShortcut>⌘L</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuItem>
          Duplicate
          <ContextMenuShortcut>⌘D</ContextMenuShortcut>
        </ContextMenuItem>
        <ContextMenuSub>
          <ContextMenuSubTrigger>Move to</ContextMenuSubTrigger>
          <ContextMenuSubContent className="w-44">
            <ContextMenuGroup>
              <ContextMenuItem>Northwind redesign</ContextMenuItem>
              <ContextMenuItem>Halyard launch</ContextMenuItem>
            </ContextMenuGroup>
            <ContextMenuSeparator />
            <ContextMenuItem>New project…</ContextMenuItem>
          </ContextMenuSubContent>
        </ContextMenuSub>
      </ContextMenuGroup>
      <ContextMenuSeparator />
      <ContextMenuCheckboxItem defaultChecked>Available offline</ContextMenuCheckboxItem>
      <ContextMenuSeparator />
      <ContextMenuItem variant="destructive">
        Move to trash
        <ContextMenuShortcut>⌫</ContextMenuShortcut>
      </ContextMenuItem>
    </ContextMenuContent>
  </ContextMenu>
);
