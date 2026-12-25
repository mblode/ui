import { AspectRatio } from "@/registry/default/ui/aspect-ratio";

/** An inline SVG, so the demo ships no binaries and hotlinks nothing. */
const cover = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450"><rect width="800" height="450" fill="#cfd9df"/><circle cx="590" cy="150" r="62" fill="#f4efe6"/><path d="M0 330 Q200 230 420 318 T800 280 V450 H0 Z" fill="#7f97a3"/><path d="M0 384 Q240 306 470 372 T800 344 V450 H0 Z" fill="#3f5866"/></svg>',
)}`;

export default function AspectRatioDemo() {
  return (
    <figure className="w-full max-w-sm">
      <AspectRatio className="overflow-hidden rounded-xl bg-muted" ratio={16 / 9}>
        {/* oxlint-disable-next-line nextjs/no-img-element -- a data URI has nothing to optimise */}
        <img
          alt="A pale sun over two rows of blue hills"
          className="size-full object-cover"
          src={cover}
        />
      </AspectRatio>
      <figcaption className="mt-3 text-muted-foreground text-sm">
        The cover stays 16:9 at any width.
      </figcaption>
    </figure>
  );
}
