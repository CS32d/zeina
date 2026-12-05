import { motion } from "motion/react";
import showcase from "@/assets/auth/auth-showcase.webp";

export function AuthShowcase({ panelLayout, animated, swapped }: { panelLayout: "position" | false; animated: boolean; swapped: boolean }) {
  return (
    <motion.div
      layout={panelLayout}
      transition={{
        layout: {
          duration: 0.85,
          ease: [0.65, 0.05, 0.22, 1],
        },
      }}
      className={[
        "relative hidden w-[44.4%] shrink-0 overflow-hidden lg:block",
        animated
          ? "z-10 transition-[border-radius] duration-[850ms] motion-reduce:transition-none"
          : "",
        swapped
          ? "lg:order-first [border-start-end-radius:70px_225px]"
          : "[border-start-start-radius:70px_225px]",
      ].join(" ")}
    >
      <img
        src={showcase}
        alt=""
        className={`absolute inset-y-0 h-full w-[145%] max-w-none object-cover object-left ${
          swapped ? "right-0 -scale-x-100" : "left-0"
        }`}
      />
    </motion.div>
  );
}
