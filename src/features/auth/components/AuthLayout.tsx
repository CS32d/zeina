import { AuthHeading } from "./AuthHeading";
import { AuthShowcase } from "./AuthShowcase";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";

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
    <PageBackdrop
      className={contentKey === "login" ? "auth-login-backdrop" : ""}
    >
      <section
        dir="rtl"
        className={`relative mx-auto w-[calc(100%-2rem)] max-w-[1032px] sm:w-[calc(100%-3rem)] ${animated ? "auth-entry-shell" : ""}`}
      >
        <div className="auth-responsive-card relative flex min-h-[39.125rem] overflow-hidden rounded-[1.5625rem] border-[0.1875rem] border-border bg-page bg-[radial-gradient(ellipse_at_bottom_right,var(--color-rose-soft)_0%,transparent_45%)]">
          <motion.div
            layout={panelLayout}
            transition={{
              layout: {
                duration: 0.85,
                ease: [0.65, 0.05, 0.22, 1],
              },
            }}
            className={[
              "auth-responsive-panel flex min-w-0 flex-1 items-center justify-center py-10",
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
                "auth-responsive-content flex min-w-0 w-full flex-col gap-5",
                wide ? "max-w-[32.8125rem]" : "max-w-[24.6875rem]",
              ].join(" ")}
            >
              {header}

              {(title || subtitle) && (
                <AuthHeading title={title} subtitle={subtitle} />
              )}

              {children}
            </motion.div>
          </motion.div>

          <AuthShowcase panelLayout={panelLayout} animated={animated} swapped={swapped} />
        </div>
      </section>
    </PageBackdrop>
  );
}
