"use client";

import { FileIcon } from "blode-icons-react";
import * as React from "react";

import { cn } from "cn";

interface FileThumbnailProps extends Omit<React.ComponentProps<"div">, "style"> {
  /** The file to preview. Images render a thumbnail; everything else shows a
   *  file icon with the truncated filename. */
  file: File;
  /** Side length of the square tile in pixels. Defaults to 64. */
  size?: number;
}

// ─── FileThumbnail ──────────────────────────────────────────────────────────
// A square preview tile for an attached file. Images render via an object URL
// (revoked on unmount); all other types fall back to a file icon + name. No
// PDF rasterization — keeps the component dependency-free.
const FileThumbnail = ({ file, size = 64, className, ...props }: FileThumbnailProps) => {
  const isImage = file.type.startsWith("image/");
  // The URL lives exactly as long as the image showing it. Made during render, it
  // would stay revoked after Strict Mode's first cleanup.
  const showPreview = React.useCallback(
    (image: HTMLImageElement) => {
      const url = URL.createObjectURL(file);
      image.src = url;
      return () => URL.revokeObjectURL(url);
    },
    [file],
  );

  return (
    <div
      className={cn(
        "relative flex shrink-0 flex-col items-center justify-center gap-1 overflow-hidden rounded-xl border border-border bg-card",
        className,
      )}
      data-slot="file-thumbnail"
      style={{ height: size, width: size }}
      {...props}
    >
      {isImage ? (
        // eslint-disable-next-line next/no-img-element -- object-URL blob preview, not a remote asset
        <img alt={file.name} className="h-full w-full object-cover" ref={showPreview} />
      ) : (
        <>
          <FileIcon className="size-5 text-muted-foreground" />
          <span className="max-w-full truncate px-1.5 text-[10px] text-muted-foreground leading-none">
            {file.name}
          </span>
        </>
      )}
    </div>
  );
};

export { FileThumbnail };
export type { FileThumbnailProps };
