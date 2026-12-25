import {
  ClockIcon,
  CreditCardIcon,
  FileTextIcon,
  FolderIcon,
  PeopleAddIcon,
  SettingsIcon,
} from "blode-icons-react";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from "@/registry/default/ui/command";

export const CommandDemo = () => (
  <Command className="max-w-sm ring-1 ring-foreground/10">
    <CommandInput aria-label="Search commands" placeholder="Search or run a command…" />
    <CommandList>
      <CommandEmpty>Nothing matches that search.</CommandEmpty>
      <CommandGroup heading="Actions">
        <CommandItem>
          <FileTextIcon />
          <span>Create invoice</span>
          <CommandShortcut>⌘I</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <ClockIcon />
          <span>Start timer</span>
          <CommandShortcut>⌘T</CommandShortcut>
        </CommandItem>
        <CommandItem>
          <PeopleAddIcon />
          <span>Invite a teammate</span>
        </CommandItem>
      </CommandGroup>
      <CommandSeparator />
      <CommandGroup heading="Go to">
        <CommandItem>
          <FolderIcon />
          <span>Projects</span>
        </CommandItem>
        <CommandItem>
          <CreditCardIcon />
          <span>Billing</span>
        </CommandItem>
        <CommandItem>
          <SettingsIcon />
          <span>Settings</span>
          <CommandShortcut>⌘,</CommandShortcut>
        </CommandItem>
      </CommandGroup>
    </CommandList>
  </Command>
);
