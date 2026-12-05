import { useState } from "react";
import { Navigate } from "react-router";
import { RefreshCw } from "lucide-react";

import { Button } from "@/components/ui";
import { getApiErrorMessage } from "@/services/api-error";
import { useAuthStore } from "@/stores/auth.store";

import { AccountInfoFields } from "../components/AccountInfoFields";
import { EditProfileForm } from "../components/EditProfileForm";
import { ProfileSideCard } from "../components/ProfileSideCard";
import { useProfileQuery } from "../hooks";

function ProfileContent({
  userId,
  revision,
}: {
  userId: number;
  revision: number;
}) {
  const [editing, setEditing] = useState(false);
  const [notice, setNotice] = useState("");
  const query = useProfileQuery(userId, revision);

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

  return (
    <section dir="rtl" className="min-h-[70vh] bg-page px-4 py-10 md:py-16 lg:min-h-0 lg:py-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-8 lg:mb-5 font-display text-heading-1 text-primary">
          الملف الشخصي
        </h1>

        <div className="grid gap-6 md:grid-cols-[17.5rem_1fr]">
          <ProfileSideCard
            name={profile.name}
            status={profile.verificationStatus}
          />

          <div className="rounded-card border border-border bg-surface p-5 shadow-sm md:p-8">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-heading-2 text-primary">
                معلومات الحساب
              </h2>

              <div className="flex gap-2">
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

                {!editing && (
                  <button
                    type="button"
                    disabled={query.isFetching}
                    onClick={() => {
                      setNotice("");
                      setEditing(true);
                    }}
                    className="rounded-pill border-2 border-secondary bg-primary-soft px-8 py-2 font-semibold text-ink disabled:opacity-50"
                  >
                    تعديل
                  </button>
                )}
              </div>
            </div>

            {notice && (
              <p
                role="status"
                className="mb-4 rounded-card bg-green-50 p-3 text-sm text-green-700"
              >
                {notice}
              </p>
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

            <AccountInfoFields profile={profile} />
          </div>
        </div>
      </div>
    </section>
  );
}

export default function ProfilePage() {
  const user = useAuthStore((state) => state.user);
  const revision = useAuthStore((state) => state.revision);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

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
