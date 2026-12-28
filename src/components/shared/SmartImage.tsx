import Image from "next/image";
import { cn, isSvgPath } from "@/lib/utils";
import type { MediaAsset } from "@/types/content";

interface SmartImageProps {
  asset: MediaAsset;
  fill?: boolean;
  priority?: boolean;
  sizes?: string;
  className?: string;
  imgClassName?: string;
}

export function SmartImage({
  asset,
  fill = false,
  priority = false,
  sizes = "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw",
  className,
  imgClassName,
}: SmartImageProps) {
  const unoptimized = isSvgPath(asset.src);

  if (fill) {
    return (
      <div className={cn("relative overflow-hidden bg-surface", className)}>
        <Image
          src={asset.src}
          alt={asset.alt}
          fill
          priority={priority}
          sizes={sizes}
          unoptimized={unoptimized}
          className={cn("object-cover", imgClassName)}
        />
      </div>
    );
  }

  return (
    <Image
      src={asset.src}
      alt={asset.alt}
      width={asset.width}
      height={asset.height}
      priority={priority}
      sizes={sizes}
      unoptimized={unoptimized}
      className={cn("h-auto w-full object-cover", imgClassName)}
    />
  );
}
