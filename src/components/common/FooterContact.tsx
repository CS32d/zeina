import { Mail, MapPin, Phone } from "lucide-react";

const headingClass = "font-sans text-lg font-bold text-on-primary";

const linkClass = [
  "block text-base text-on-primary/90",
  "transition-colors duration-300 hover:text-secondary focus-visible:text-secondary motion-safe:transition-[color,transform] motion-safe:hover:-translate-x-1",
].join(" ");

export function FooterContact({ phone, email, address }: { phone?: string; email?: string; address?: string }) {
  return (
    <div className="space-y-4">
      <h2 className={headingClass}>معلومات الاتصال</h2>
      {phone && (
        <a
          href={`tel:${phone}`}
          dir="ltr"
          className={`${linkClass} flex items-center justify-end gap-2`}
        >
          {phone}
          <Phone size={16} aria-hidden="true" className="shrink-0" />
        </a>
      )}
      {email && (
        <a
          href={`mailto:${email}`}
          dir="ltr"
          className={`${linkClass} flex items-center justify-end gap-2`}
        >
          {email}
          <Mail size={16} aria-hidden="true" className="shrink-0" />
        </a>
      )}
      {address && (
        <p
          dir="ltr"
          className="flex items-center justify-end gap-2 text-base text-on-primary/90"
        >
          {address}
          <MapPin size={16} aria-hidden="true" className="shrink-0" />
        </p>
      )}
    </div>
  );
}
