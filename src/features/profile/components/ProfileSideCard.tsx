import { Link } from "react-router";
import { useMutation } from "@tanstack/react-query";
import { UserRound } from "lucide-react";

import { authService } from "@/services/auth.service";
import type { VerificationStatus } from "@/types/auth.types";
import { verificationColors, verificationLabels } from "../verification";

const links = [
  { to: "/register/pending", label: "توثيق هوية" },
  { to: "/wallet", label: "المحفظة" },
  { to: "/profile/devices", label: "الأجهزة المتصلة" },
];

interface Props {
  name: string;
  status: VerificationStatus;
}

export function ProfileSideCard({ name, status }: Props) {
  const logout = useMutation({ mutationFn: authService.logout });

  return (
    <aside className="flex flex-col items-center gap-4 self-start rounded-card border-2 border-border bg-surface p-6 shadow-md">
      {/* Avatar upload has no API: static icon on purpose. */}
      <div className="grid size-24 place-items-center rounded-xl bg-primary-soft text-primary">
        <UserRound size={44} />
      </div>

      <h2 className="break-all text-center font-display text-heading-3 text-primary">
        {name}
      </h2>

      <span
        className={`rounded-pill px-4 py-1 text-sm font-semibold ${verificationColors[status] ?? ""}`}
      >
        {verificationLabels[status] ?? "حالة غير معروفة"}
      </span>

      <nav className="flex w-full flex-col items-center gap-1 py-2">
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            className="w-full rounded-card p-3 text-center font-semibold text-ink hover:bg-primary-soft"
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <button
        type="button"
        disabled={logout.isPending}
        onClick={() => logout.mutate()}
        className="w-full rounded-pill bg-primary px-4 py-3 font-semibold text-on-primary disabled:opacity-60"
      >
        {logout.isPending ? "جاري الخروج..." : "تسجيل خروج"}
      </button>
    </aside>
  );
}
