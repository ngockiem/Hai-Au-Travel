"use client";

import { useCallback, useState } from "react";
import Image, { type ImageProps } from "next/image";
import { cn } from "@/lib/utils";
import { IMAGE_BLUR_MAP } from "@/lib/image-blur";

interface SmoothImageProps extends Omit<ImageProps, "onLoad"> {
  className?: string;
}

export default function SmoothImage({
  className,
  priority,
  alt,
  src,
  quality = 82,
  placeholder,
  blurDataURL,
  decoding,
  fetchPriority,
  ...props
}: SmoothImageProps) {
  const [loaded, setLoaded] = useState(Boolean(priority));

  const resolvedBlur =
    blurDataURL ?? (typeof src === "string" ? IMAGE_BLUR_MAP[src] : undefined);
  const resolvedPlaceholder =
    placeholder ?? (resolvedBlur ? "blur" : "empty");

  const imgRef = useCallback(
    (node: HTMLImageElement | null) => {
      if (node && node.complete && node.naturalWidth > 0) {
        setLoaded(true);
      }
    },
    []
  );

  return (
    <Image
      ref={imgRef}
      {...props}
      src={src}
      alt={alt}
      quality={quality}
      priority={priority}
      placeholder={resolvedPlaceholder}
      blurDataURL={resolvedPlaceholder === "blur" ? resolvedBlur : undefined}
      decoding={decoding ?? (priority ? "sync" : "async")}
      fetchPriority={fetchPriority ?? (priority ? "high" : undefined)}
      referrerPolicy="no-referrer"
      onLoad={() => setLoaded(true)}
      className={cn(
        "transition-opacity duration-300 ease-out",
        loaded || resolvedPlaceholder === "blur" ? "opacity-100" : "opacity-0",
        className
      )}
    />
  );
}
