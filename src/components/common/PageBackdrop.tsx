import type { ReactNode } from "react";

import blossom from "@/assets/home/decor-blossom-branch.webp";
import floralCorner from "@/assets/home/decor-floral-corner.webp";

export interface PageBackdropProps {
  children: ReactNode;
  className?: string;
}

/**
 * Decorative page background used by the account pages
 * (soft diagonal shape, floral corners and the maroon side bands).
 * Content is rendered above the decoration.
 */
export function PageBackdrop({
  children,
  className = "",
}: PageBackdropProps) {
  return (
    <div
      className={[
        "relative isolate overflow-x-clip bg-page",
        "py-12 sm:py-16 lg:py-section",
        className,
      ].join(" ")}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute inset-x-0 top-0 h-[41.0625rem] max-h-full bg-linear-to-b from-section/70 to-page [clip-path:polygon(0_0,100%_0,100%_72%,0_100%)]" />

        <img
          src={floralCorner}
          alt=""
          className="absolute -top-24 -right-20 w-60 max-w-none opacity-60 sm:w-80 sm:opacity-100 lg:-right-16 lg:w-[22.5rem]"
        />

        <img
          src={blossom}
          alt=""
          className="absolute -top-8 -left-24 w-72 max-w-none rotate-[65deg] opacity-50 sm:-left-16 sm:opacity-80 lg:w-[18.75rem]"
        />

        <div className="page-backdrop-side-bands absolute bottom-24 start-auto left-0 hidden lg:block">
          <div className="h-14 w-24 bg-primary [clip-path:polygon(0_0,100%_0,100%_40%,0_100%)]" />
          <div className="-mt-2 h-14 w-16 bg-primary-soft [clip-path:polygon(0_0,100%_0,100%_40%,0_100%)]" />
        </div>
      </div>

      {children}
    </div>
  );
}
