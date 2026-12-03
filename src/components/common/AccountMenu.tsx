import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router";
import { UserRound, ChevronDown, LogOut } from "lucide-react";

import { useAuthStore } from "@/stores/auth.store";
import { authService } from "@/services/auth.service";

export function AccountMenu() {
  const user = useAuthStore((state) => state.user);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const logout = useMutation({
    mutationFn: authService.logout,
    retry: false,
    onSettled: () => {
      queryClient.clear();
      navigate("/", { replace: true });
    },
  });

  if (!user) return null;

  return (
    <details className="relative z-50">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-center gap-2 rounded-pill bg-primary px-5 py-2 text-on-primary shadow-control transition-colors hover:bg-primary-hover [&::-webkit-details-marker]:hidden">
        <UserRound size={20} />
        <span className="max-w-36 truncate text-sm font-bold">
          {user.name}
        </span>
        <ChevronDown size={16} />
      </summary>

      <div className="absolute end-0 top-full z-50 mt-3 w-64 rounded-card border border-border bg-surface p-4 shadow-lg">
        <p className="font-bold text-primary">حسابي</p>

        <p className="mt-2 text-sm text-ink">
          {user.name}
        </p>

        <p dir="ltr" className="mt-1 break-all text-right text-xs text-ink-muted">
          {user.email}
        </p>

        <hr className="my-3 border-border" />

        <Link
          to="/profile"
          onClick={(event) => {
            event.currentTarget.closest("details")?.removeAttribute("open");
          }}
          className="flex items-center gap-2 rounded-card px-3 py-2 text-sm text-primary hover:bg-primary-soft"
        >
          <UserRound size={18} />
          الملف الشخصي
        </Link>

        <Link
          to="/register/pending"
          onClick={(event) => {
            event.currentTarget.closest("details")?.removeAttribute("open");
          }}
          className="block rounded-card px-3 py-2 text-sm text-primary hover:bg-primary-soft"
        >
          توثيق الهوية
        </Link>

        <button
          type="button"
          disabled={logout.isPending}
          onClick={() => logout.mutate()}
          className="flex w-full items-center gap-2 rounded-card px-3 py-2 text-sm text-primary hover:bg-primary-soft disabled:opacity-50"
        >
          <LogOut size={18} />
          {logout.isPending
            ? "جارٍ تسجيل الخروج..."
            : "تسجيل الخروج"}
        </button>
      </div>
    </details>
  );
}
