import {
  Item,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@/registry/default/ui/item";

const music = [
  {
    album: "Electric Nights",
    artist: "Neon Dreams",
    cover: "#1f3a3d",
    duration: "3:45",
    title: "Midnight City Lights",
  },
  {
    album: "Urban Stories",
    artist: "The Morning Brew",
    cover: "#dd8f6b",
    duration: "4:05",
    title: "Coffee Shop Conversations",
  },
  {
    album: "Binary Beats",
    artist: "Cyber Symphony",
    cover: "#3f6f93",
    duration: "3:30",
    title: "Digital Rain",
  },
];

/** A two-tone cover as an inline SVG, so the demo hotlinks nothing. */
const coverSrc = (color: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="${color}"/><circle cx="16" cy="16" r="8" fill="#fff" fill-opacity=".35"/></svg>`,
  )}`;

export const ItemImage = () => (
  <div className="flex w-full max-w-md flex-col gap-6">
    <ItemGroup className="gap-4">
      {music.map((song) => (
        <Item asChild key={song.title} variant="outline">
          <a href="#track">
            <ItemMedia variant="image">
              {/* oxlint-disable-next-line nextjs/no-img-element -- a data URI has nothing to optimise */}
              <img
                alt=""
                className="object-cover"
                height={32}
                src={coverSrc(song.cover)}
                width={32}
              />
            </ItemMedia>
            <ItemContent>
              <ItemTitle className="line-clamp-1">
                {song.title} - <span className="text-muted-foreground">{song.album}</span>
              </ItemTitle>
              <ItemDescription>{song.artist}</ItemDescription>
            </ItemContent>
            <ItemContent className="flex-none text-center">
              <ItemDescription>{song.duration}</ItemDescription>
            </ItemContent>
          </a>
        </Item>
      ))}
    </ItemGroup>
  </div>
);
