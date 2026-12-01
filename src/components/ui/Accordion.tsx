import { useId, useState } from "react";
import type { ReactNode } from "react";

import chevronIcon from "@/assets/icons/chevron-down.svg";

export interface AccordionProps {
  title: string;
  defaultOpen?: boolean;
  children: ReactNode;
  className?: string;
}

export function Accordion({
  title,
  defaultOpen = false,
  children,
  className = "",
}: AccordionProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div className={`w-full ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((current) => !current)}
        className={[
          "flex min-h-12 w-full items-center justify-between gap-3",
          "rounded-card border-2 border-secondary bg-surface px-4 py-2",
          "text-start text-body text-ink",
          "transition-colors duration-200 motion-reduce:transition-none",
          "hover:border-field-focus",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
        ].join(" ")}
      >
        <span>{title}</span>
        <img
          src={chevronIcon}
          alt=""
          aria-hidden="true"
          className={[
            "size-5 shrink-0 transition-transform duration-200",
            "motion-reduce:transition-none",
            open ? "rotate-180" : "",
          ].join(" ")}
        />
      </button>

      {open && (
        <div
          id={panelId}
          className="mt-1 rounded-card bg-section p-2 shadow-dropdown"
        >
          {children}
        </div>
      )}
    </div>
  );
}
