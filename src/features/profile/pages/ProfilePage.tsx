import { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { EditProfileForm } from "../components/EditProfileForm";
import { Pencil } from "lucide-react";
import { Link, Navigate } from "react-router";
import {
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  ShieldCheck,
  Wallet,
  RefreshCw,
} from "lucide-react";

import { Button, Input } from "@/components/ui";
import { authService } from "@/services/auth.service";
import { getApiErrorMessage } from "@/services/api-error";
import { useAuthStore } from "@/stores/auth.store";
import type { VerificationStatus } from "@/types/auth.types";

const verificationLabels: Record<VerificationStatus, string> = {
  NONE: "غير موثق",
  PENDING: "قيد المراجعة",
  APPROVED: "تم توثيق الهوية",
  REJECTED: "تم رفض التوثيق",
};

const verificationColors: Record<VerificationStatus, string> = {
  NONE: "bg-stone-100 text-stone-700",
  PENDING: "bg-amber-50 text-amber-800",
  APPROVED: "bg-green-50 text-green-700",
  REJECTED: "bg-red-50 text-red-700",
};

function formatDate(value: string) {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? "غير متوفر"
    : new Intl.DateTimeFormat("ar", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(date);
}

function ProfileContent({
  userId,
  revision,
}: {
  userId: number;
  revision: number;
}) {
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");

  const query = useQuery({
    queryKey: ["profile", userId, revision],
    queryFn: async ({ signal }) => {
      const profile = await authService.profile(signal);

      if (
        profile.id !== userId ||
        profile.role !== "CUSTOMER" ||
        useAuthStore.getState().revision !== revision
      ) {
        throw new Error("Session changed");
      }

      return profile;
    },
    retry: false,
    gcTime: 0,
    staleTime: 0,
  });

  useEffect(() => {
    const profile = query.data;

    if (!profile || query.isError) return;

    const state = useAuthStore.getState();

    if (
      state.revision !== revision ||
      state.user?.id !== profile.id
    ) return;

    useAuthStore.setState({
      user: {
        id: profile.id,
        name: profile.name,
        email: profile.email,
        phone: profile.phone,
        role: profile.role,
      },
    });
  }, [query.data, query.isError, revision]);

  if (query.isPending) {
    return (
      <div role="status" className="py-24 text-center text-primary">
        جاري تحميل معلومات الحساب...
      </div>
    );
  }

  if (query.isError) {
    return (
      <div className="mx-auto flex max-w-md flex-col gap-4 px-4 py-20 text-center">
        <p role="alert" className="text-error">
          {getApiErrorMessage(query.error)}
        </p>

        <Button
          fullWidth
          loading={query.isFetching}
          onClick={() => void query.refetch()}
        >
          إعادة المحاولة
        </Button>
      </div>
    );
  }

  const profile = query.data;
  const status = profile.verificationStatus;

  return (
    <section
      dir="rtl"
      className="min-h-[70vh] bg-page px-4 py-10 md:py-16"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 text-center">
          <h1 className="font-display text-heading-1 text-primary">
            حسابي
          </h1>

          <p className="mt-2 text-body">
            أهلاً بك في Event Box، يمكنك متابعة معلومات حسابك من هنا.
          </p>
        </header>

        <div className="grid gap-6 md:grid-cols-[280px_1fr]">
          <aside className="flex flex-col items-center gap-4 self-start rounded-card border border-border bg-surface p-6 shadow-sm">
            <div className="grid size-24 place-items-center rounded-full bg-primary-soft text-primary">
              <UserRound size={44} />
            </div>

            <h2 className="break-all text-center font-display text-heading-3 text-primary">
              {profile.name}
            </h2>

            <span
              className={`rounded-pill px-4 py-2 text-sm font-semibold ${verificationColors[status] ?? ""}`}
            >
              {verificationLabels[status] ?? "حالة غير معروفة"}
            </span>

            <hr className="w-full border-border" />

            <Link
              to="/register/pending"
              className="flex w-full items-center gap-3 rounded-card p-3 text-primary hover:bg-primary-soft"
            >
              <ShieldCheck size={22} />
              توثيق الهوية
            </Link>

            <Link
              to="/wallet"
              className="flex w-full items-center gap-3 rounded-card p-3 text-primary hover:bg-primary-soft"
            >
              <Wallet size={22} />
              المحفظة
            </Link>
          </aside>

          <div className="rounded-card border border-border bg-surface p-5 shadow-sm md:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-heading-3 text-primary">
                معلومات الحساب
              </h2>

              <button
                type="button"
                disabled={query.isFetching}
                onClick={() => void query.refetch()}
                className="flex items-center gap-2 rounded-card border border-border px-3 py-2 text-sm text-primary disabled:opacity-50"
              >
                <RefreshCw
                  size={17}
                  className={query.isFetching ? "animate-spin" : ""}
                />
                تحديث
              </button>
            </div>

            {notice && (
              <p role="status" className="mb-4 rounded-card bg-green-50 p-3 text-sm text-green-700">
                {notice}
              </p>
            )}

            {!editing && (
              <button
                type="button"
                disabled={query.isFetching}
                onClick={() => {
                  setNotice("");
                  setEditing(true);
                }}
                className="mb-5 flex items-center gap-2 rounded-card border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary-soft disabled:opacity-50"
              >
                <Pencil size={18} />
                تعديل المعلومات
              </button>
            )}

            {editing && (
              <EditProfileForm
                profile={profile}
                revision={revision}
                onSaved={() => {
                  setEditing(false);
                  setNotice("تم حفظ معلومات الحساب بنجاح.");
                }}
                onCancel={() => setEditing(false)}
              />
            )}

            <div className="grid gap-5">
              <Input
                label="الاسم الكامل"
                value={profile.name}
                readOnly
                startIcon={<UserRound size={20} className="text-primary" />}
              />

              <Input
                label="البريد الإلكتروني"
                value={profile.email}
                dir="ltr"
                readOnly
                startIcon={<Mail size={20} className="text-primary" />}
              />

              <Input
                label="رقم الهاتف"
                value={profile.phone ?? "غير مضاف"}
                dir="ltr"
                readOnly
                startIcon={<Phone size={20} className="text-primary" />}
              />

              <Input
                label="تاريخ إنشاء الحساب"
                value={formatDate(profile.createdAt)}
                readOnly
                startIcon={<CalendarDays size={20} className="text-primary" />}
              />

              <div className="rounded-card bg-primary-soft p-4">
                <div className="flex items-center gap-2 font-bold text-primary">
                  <ShieldCheck size={22} />
                  حالة توثيق الهوية
                </div>

                <p className="mt-2 text-sm text-ink">
                  {verificationLabels[status] ?? "حالة غير معروفة"}
                </p>

                <Link
                  to="/register/pending"
                  className="mt-3 inline-block text-sm font-semibold text-primary underline"
                >
                  عرض تفاصيل التوثيق
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const revision = useAuthStore((state) => state.revision);
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated,
  );

  if (!isAuthenticated || !user || user.role !== "CUSTOMER") {
    return <Navigate to="/login" replace />;
  }

  return (
    <ProfileContent
      key={`${user.id}:${revision}`}
      userId={user.id}
      revision={revision}
    />
  );
}
