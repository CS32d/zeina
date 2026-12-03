import type { ReactNode } from "react";
import {
  CheckCircle2,
  CircleX,
  Info,
  TriangleAlert,
} from "lucide-react";

export interface AlertProps {
  variant?: "success" | "warning" | "error" | "info";
  title?: string;
  children: ReactNode;
  className?: string;
}

const variants = {
  success: {
    classes: "border-success bg-success-soft",
    iconClass: "text-success",
    icon: CheckCircle2,
  },
  warning: {
    classes: "border-warning bg-warning-soft",
    iconClass: "text-warning",
    icon: TriangleAlert,
  },
  error: {
    classes: "border-error bg-error-soft",
    iconClass: "text-error",
    icon: CircleX,
  },
  info: {
    classes: "border-info bg-info-soft",
    iconClass: "text-info",
    icon: Info,
  },
} as const;

export function Alert({
  variant = "info",
  title,
  children,
  className = "",
}: AlertProps) {
  const { classes, iconClass, icon: Icon } = variants[variant];

  return (
    <div
      role={variant === "error" || variant === "warning" ? "alert" : "status"}
      className={[
        "flex items-start gap-3 rounded-card border-2 px-4 py-3",
        "text-body text-ink",
        classes,
        className,
      ].join(" ")}
    >
      <Icon
        aria-hidden="true"
        size={22}
        className={`mt-0.5 shrink-0 ${iconClass}`}
      />

      <div className="min-w-0 space-y-1">
        {title && <p className="font-bold">{title}</p>}
        <div>{children}</div>
      </div>
    </div>
  );
}
