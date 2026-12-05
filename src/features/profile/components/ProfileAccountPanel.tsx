import { RefreshCw } from "lucide-react";

import { AccountInfoFields } from "../components/AccountInfoFields";
import { EditProfileForm } from "../components/EditProfileForm";

import type { useProfilePage } from "../hooks/useProfilePage";

export function ProfileAccountPanel({ query, profile, revision, editing, setEditing, notice, setNotice }: Pick<ReturnType<typeof useProfilePage>, "query" | "editing" | "setEditing" | "notice" | "setNotice"> & { profile: NonNullable<ReturnType<typeof useProfilePage>["query"]["data"]>; revision: number }) {
  return (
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
  );
}
