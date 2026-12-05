import { motion, useReducedMotion } from "motion/react";

export default function HeroLines() {
  const reduced = useReducedMotion();

  return (
    <svg
      viewBox="0 0 775 800"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden="true"
      className="hero-reference-lines"
    >
      {[0, 35, 70].map((offset, i) => (
        <motion.path
          key={i}
          d="M0 642 C150 664 260 631 408 632 C568 632 708 674 775 795"
          transform={`translate(0 ${offset})`}
          stroke="var(--color-accent)"
          strokeWidth="1.4"
          initial={{ pathLength: reduced ? 1 : 0 }}
          animate={{ pathLength: 1 }}
          transition={{
            duration: reduced ? 0 : 2.5,
            delay: reduced ? 0 : i * 0.25,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}
