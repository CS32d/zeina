import { motion } from "motion/react";

interface HeroImageProps {
  src: string;
  alt: string;
}

export function HeroImage({ src, alt }: HeroImageProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 0.15 }}
      className="hero-reference-image"
    >
      <div className="hero-reference-clip">
        <img src={src} alt={alt} fetchPriority="high" />
      </div>

      <svg viewBox="0 0 100 100"
        className="hero-reference-flower"
        aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => (
          <ellipse key={i} cx="50" cy="21" rx="10" ry="19"
            fill="currentColor"
            transform={`rotate(${i * 36} 50 50)`} />
        ))}
        <circle cx="50" cy="50" r="12" fill="var(--color-page)" />
      </svg>
    </motion.div>
  );
}
