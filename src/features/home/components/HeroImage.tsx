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
      className="min-w-0 origin-left"
    >
      <img
        src={src}
        alt={alt}
        className="block aspect-[6/5] w-full rounded-tr-[clamp(85px,14vw,240px)] object-cover lg:aspect-[665/790]"
      />
    </motion.div>
  );
}
