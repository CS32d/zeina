interface DecorFlowerProps {
  className?: string;
}

/** Decorative 8-petal flower from the Figma home design (maroon, white centre). */
export function DecorFlower({ className = "" }: DecorFlowerProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 60 60"
      className={`shrink-0 text-primary ${className}`}
    >
      <g fill="currentColor">
        {Array.from({ length: 8 }, (_, i) => (
          <ellipse
            key={i}
            cx="30"
            cy="14"
            rx="8"
            ry="14"
            transform={`rotate(${i * 45} 30 30)`}
          />
        ))}
      </g>
      <circle cx="30" cy="30" r="7.5" fill="#fff" />
    </svg>
  );
}
