import { CalendarDays, Mail, Phone, UserRound } from "lucide-react";

import { Input } from "@/components/ui";
import type { UserProfile } from "@/types/auth.types";
import { formatDate } from "../verification";

export function AccountInfoFields({ profile }: { profile: UserProfile }) {

  return (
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
    </div>
  );
}
