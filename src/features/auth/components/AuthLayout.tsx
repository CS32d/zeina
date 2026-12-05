import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

import showcase from "@/assets/auth/auth-showcase.webp";
import { PageBackdrop } from "@/components/common/PageBackdrop";

export interface AuthLayoutProps {
  title?: string;
  subtitle?: string;
  header?: ReactNode;
  wide?: boolean;
  swapped?: boolean;
  contentKey?: string;
  children: ReactNode;
}

export function AuthLayout({
  title,
  subtitle,
  header,
  wide = false,
  swapped = false,
  contentKey,
  children,
}: AuthLayoutProps) {
  const reducedMotion = useReducedMotion();
  const animated = contentKey !== undefined;

  const panelLayout =
    animated && !reducedMotion ? "position" : false;

  return (
    <PageBackdrop>
      <section
        dir="rtl"
        className="relative mx-auto w-[calc(100%-2rem)] max-w-[1032px] sm:w-[calc(100%-3rem)]"
      >
        <div className="relative flex min-h-[39.125rem] overflow-hidden rounded-[1.5625rem] border-[0.1875rem] border-border bg-page bg-[radial-gradient(ellipse_at_bottom_right,var(--color-rose-soft)_0%,transparent_45%)]">
          <motion.div
            layout={panelLayout}
            transition={{
              layout: {
                duration: 0.85,
                ease: [0.65, 0.05, 0.22, 1],
              },
            }}
            className={[
              "flex flex-1 items-center justify-center py-10",
              wide ? "px-4" : "px-5 sm:px-10",
            ].join(" ")}
          >
            <motion.div
              key={contentKey}
              initial={
                animated && !reducedMotion
                  ? { opacity: 0, y: 8 }
                  : false
              }
              animate={
                animated
                  ? { opacity: 1, y: 0 }
                  : undefined
              }
              transition={{
                duration: reducedMotion ? 0 : 0.45,
                delay: reducedMotion ? 0 : 0.2,
                ease: "easeOut",
              }}
              className={[
                "flex w-full flex-col gap-5",
                wide ? "max-w-[32.8125rem]" : "max-w-[24.6875rem]",
              ].join(" ")}
            >
              {header}

              {(title || subtitle) && (
                <div className="flex flex-col items-center gap-1 text-center">
                  {title && (
                    <h1 className="font-display text-heading-1 text-[#101828]">
                      {title}
                    </h1>
                  )}

                  {subtitle && (
                    <p className="text-body text-ink">
                      {subtitle}
                    </p>
                  )}
                </div>
              )}

              {children}
            </motion.div>
          </motion.div>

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
        </div>
      </section>
    </PageBackdrop>
  );
}
