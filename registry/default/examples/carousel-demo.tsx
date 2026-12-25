import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/registry/default/ui/carousel";

const palettes = [
  { colors: ["#1f3a3d", "#4f7a74", "#a9c4b4", "#f0ead8"], name: "Eucalyptus" },
  { colors: ["#3b2a35", "#8a4b52", "#dd8f6b", "#f6dfc3"], name: "Late sun" },
  { colors: ["#17324d", "#3f6f93", "#9cc0d3", "#eef3f2"], name: "Harbour" },
  { colors: ["#34302b", "#7d6f5c", "#c2b49b", "#f3eee3"], name: "Sandstone" },
];

export default function CarouselDemo() {
  return (
    <Carousel aria-label="Palette options" className="w-full max-w-[12rem] sm:max-w-xs">
      <CarouselContent>
        {palettes.map(({ colors, name }) => (
          <CarouselItem key={name}>
            <figure>
              <div className="flex aspect-16/9 overflow-hidden rounded-xl ring-1 ring-foreground/10">
                {colors.map((color) => (
                  <div className="flex-1" key={color} style={{ backgroundColor: color }} />
                ))}
              </div>
              <figcaption className="mt-3 text-center font-medium text-sm">{name}</figcaption>
            </figure>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
