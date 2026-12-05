import { motion } from "motion/react";

import floralCorner from "@/assets/home/decor-floral-corner.webp";
import blossomBranch from "@/assets/home/decor-blossom-branch.webp";

export function EventTypesFlorals({ reducedMotion }: { reducedMotion: boolean | null }) {
  return (
    <>
      <motion.img
        src={floralCorner}
        alt=""
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0, x: 25 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
        className="pointer-events-none absolute right-0 top-0 -z-10 w-32 select-none sm:w-48 lg:w-64"
      />

      <motion.img
        src={blossomBranch}
        alt=""
        aria-hidden="true"
        initial={reducedMotion ? false : { opacity: 0, x: -25 }}
        animate={{ opacity: 0.65, x: 0 }}
        transition={{ duration: 1.8, ease: "easeOut" }}
        className="pointer-events-none absolute bottom-0 left-0 -z-10 w-48 select-none lg:w-96"
      />
    </>
  );
}
