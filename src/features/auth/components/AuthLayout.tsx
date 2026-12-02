import type { ReactNode } from "react";

import showcase from "@/assets/auth/auth-showcase.webp";
import { PageBackdrop } from "@/components/common/PageBackdrop";

export interface AuthLayoutProps {
  title?: string;
  subtitle?: string;
  /** Rendered above the title, e.g. the registration stepper. */
  header?: ReactNode;
  /** Wider content column, used by the centred status pages. */
  wide?: boolean;
  children: ReactNode;
}

/**
 * Shared shell of every account page: decorated backdrop, bordered card,
 * curtain illustration on the start side and the form column on the end side.
 */
export function AuthLayout({
  title,
  subtitle,
  header,
  wide = false,
  children,
}: AuthLayoutProps) {
  return (
    <PageBackdrop>
      <section
        dir="rtl"
        className="relative mx-auto w-[calc(100%-2rem)] max-w-[1032px] sm:w-[calc(100%-3rem)]"
      >
        <div className="relative flex min-h-[626px] overflow-hidden rounded-[25px] border-[3px] border-border bg-page bg-[radial-gradient(ellipse_at_bottom_right,var(--color-rose-soft)_0%,transparent_45%)]">
          <div
            className={[
              "flex flex-1 items-center justify-center py-10",
              wide ? "px-4" : "px-5 sm:px-10",
            ].join(" ")}
          >
            <div
              className={[
                "flex w-full flex-col gap-5",
                wide ? "max-w-[525px]" : "max-w-[395px]",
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
                    <p className="text-body text-ink">{subtitle}</p>
                  )}
                </div>
              )}

              {children}
            </div>
          </div>

          <div className="relative hidden w-[44.4%] shrink-0 overflow-hidden [border-start-start-radius:70px_225px] lg:block">
            <img
              src={showcase}
              alt=""
              className="absolute inset-y-0 left-0 h-full w-[145%] max-w-none object-cover object-left"
            />
          </div>
        </div>
      </section>
    </PageBackdrop>
  );
}
