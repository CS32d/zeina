import type { LucideIcon } from "lucide-react";
import { IdCard, User, UsersRound } from "lucide-react";

export type RegisterStep = "account" | "identity" | "info";

interface StepItem {
  id: RegisterStep;
  label: string;
  icon: LucideIcon;
}

const steps: readonly StepItem[] = [
  { id: "account", label: "إنشاء حساب", icon: UsersRound },
  { id: "identity", label: "توثيق هوية", icon: IdCard },
  { id: "info", label: "معلومات الحساب", icon: User },
];

export interface RegisterStepperProps {
  current: RegisterStep;
}

/** Three-step progress header of the registration flow. */
export function RegisterStepper({ current }: RegisterStepperProps) {
  const currentIndex = steps.findIndex((step) => step.id === current);

  return (
    <ol
      aria-label="خطوات إنشاء الحساب"
      className="flex items-start justify-between gap-1"
    >
      {steps.map((step, index) => {
        const reached = index <= currentIndex;
        const Icon = step.icon;

        return (
          <li
            key={step.id}
            aria-current={index === currentIndex ? "step" : undefined}
            className="flex flex-1 items-start last:flex-none"
          >
            <div
              className={[
                "flex flex-col items-center gap-1 text-center",
                reached ? "text-ink" : "text-ink-muted/50",
              ].join(" ")}
            >
              <span
                className={[
                  "grid size-7 place-items-center rounded-pill border-2",
                  reached ? "border-primary text-primary" : "border-current",
                ].join(" ")}
              >
                <Icon size={14} aria-hidden="true" />
              </span>
              <span
                className={[
                  "whitespace-nowrap text-caption",
                  index === currentIndex ? "font-bold" : "",
                ].join(" ")}
              >
                {step.label}
              </span>
            </div>

            {index < steps.length - 1 && (
              <span
                aria-hidden="true"
                className="mt-2.5 flex-1 text-center text-lg leading-none tracking-widest text-ink-muted/50"
              >
                ···
              </span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
