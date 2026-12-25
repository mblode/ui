import { PlusIcon } from "blode-icons-react";
import { Avatar, AvatarFallback } from "@/registry/default/ui/avatar";
import { Button } from "@/registry/default/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/registry/default/ui/empty";

export default function EmptyAvatarGroup() {
  return (
    <Empty>
      <EmptyHeader>
        <EmptyMedia>
          <div className="flex -space-x-2 *:data-[slot=avatar]:size-12 *:data-[slot=avatar]:ring-2 *:data-[slot=avatar]:ring-background *:data-[slot=avatar]:grayscale">
            <Avatar>
              <AvatarFallback>AW</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>CM</AvatarFallback>
            </Avatar>
            <Avatar>
              <AvatarFallback>BN</AvatarFallback>
            </Avatar>
          </div>
        </EmptyMedia>
        <EmptyTitle>Only you so far</EmptyTitle>
        <EmptyDescription>Invite the people working on this project.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button size="sm">
          <PlusIcon />
          Invite people
        </Button>
      </EmptyContent>
    </Empty>
  );
}
