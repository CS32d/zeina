
import { motion, useReducedMotion } from "motion/react";

export default function HeroLines() {
  const shouldReduceMotion = useReducedMotion();

  const path =
    "M 470 300 C 540 385, 650 405, 790 400 C 930 395, 1040 385, 1160 415 C 1290 445, 1360 510, 1420 610";

  return (
    <svg
      viewBox="0 0 1440 700"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="
  pointer-events-none
  absolute
  left-[6.2119rem]
  top-[-1.2188rem]
  z-0
  h-[65.8125rem]
  w-[88.3125rem]
  max-w-none
"
    >
      {[0, 13, 26].map((offset, index) => (
        <motion.path
          key={index}
          d={path}
          transform={`translate(0 ${offset})`}
          stroke="var(--color-accent)"
          strokeWidth="1.4"
          strokeLinecap="round"
          fill="none"
          initial={
            shouldReduceMotion
              ? { pathLength: 1 }
              : { pathLength: 0 }
          }
          animate={{ pathLength: 1 }}
          transition={{
            duration: 2.5,
            delay: index * 0.25,
            ease: "easeInOut",
          }}
        />
      ))}
    </svg>
  );
}
