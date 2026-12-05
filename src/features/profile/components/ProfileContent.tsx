import { Button } from "@/components/ui";
import { getApiErrorMessage } from "@/services/api-error";

import { ProfileSideCard } from "../components/ProfileSideCard";

import { useProfilePage } from "../hooks/useProfilePage";
import { ProfileAccountPanel } from "./ProfileAccountPanel";

export function ProfileContent({
  userId,
  revision,
}: {
  userId: number;
  revision: number;
}) {
  const { editing, setEditing, notice, setNotice, query } = useProfilePage(userId, revision);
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

          <ProfileAccountPanel query={query} profile={profile} revision={revision} editing={editing} setEditing={setEditing} notice={notice} setNotice={setNotice} />
        </div>
      </div>
    </section>
  );
}
