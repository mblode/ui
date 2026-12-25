import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarGroup,
  AvatarGroupCount,
  AvatarImage,
} from "@/registry/default/ui/avatar";

/** An inline SVG portrait, so the demo hotlinks nobody's photo. */
const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80"><rect width="80" height="80" fill="#e4d5c3"/><path d="M12 80c0-17 12-27 28-27s28 10 28 27z" fill="#3f5866"/><circle cx="40" cy="34" r="15" fill="#c08a68"/><path d="M24 34c-2-14 7-20 16-20s18 6 16 20c-4-7-9-10-16-10s-12 3-16 10z" fill="#3b2a25"/></svg>',
)}`;

export default function AvatarDemo() {
  return (
    <div className="flex flex-row flex-wrap items-center gap-6 md:gap-12">
      <Avatar>
        <AvatarImage alt="Ada Whitfield" src={portrait} />
        <AvatarFallback>AW</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>BN</AvatarFallback>
        <AvatarBadge className="bg-success" />
      </Avatar>
      <AvatarGroup>
        <Avatar>
          <AvatarImage alt="Ada Whitfield" src={portrait} />
          <AvatarFallback>AW</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>CM</AvatarFallback>
        </Avatar>
        <Avatar>
          <AvatarFallback>DA</AvatarFallback>
        </Avatar>
        <AvatarGroupCount>+3</AvatarGroupCount>
      </AvatarGroup>
    </div>
  );
}
