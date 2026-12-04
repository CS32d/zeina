import { ImageOff } from "lucide-react";
import { useState } from "react";

interface CardImageProps {
  src?: string | null;
  alt?: string;
  className?: string;
}

/** Card photo with a soft placeholder when the image is missing or fails to load. */
export function CardImage({ src, alt = "", className = "" }: CardImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`grid w-full place-items-center bg-[linear-gradient(135deg,var(--color-peach),var(--color-rose-light))] text-primary/40 ${className}`}
      >
        <ImageOff aria-hidden="true" size={40} strokeWidth={1.5} />
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      className={`w-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-105 ${className}`}
    />
  );
}
