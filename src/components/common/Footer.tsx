import { Link } from "react-router";
import type { NavigationItem } from "./Navbar";

export interface FooterProps {
  links: readonly NavigationItem[];
  /** "خدمة العملاء" column links. */
  serviceLinks?: readonly NavigationItem[];
  email?: string;
  phone?: string;
  address?: string;
  tagline?: string;
}

const linkClass = "block text-sm text-white/90 transition-colors hover:text-white hover:underline";

export function Footer({
  links,
  serviceLinks = [
    { label: "سياسة المتجر", to: "#" },
    { label: "تقييمات العملاء", to: "#" },
    { label: "الإرجاع والاسترداد", to: "#" },
    { label: "الأسئلة الشائعة", to: "#" },
  ],
  email,
  phone,
  address = "Wellness Ave, Health City, HC 12345",
  tagline = "لكل مناسبة تفاصيلها الخاصة.",
}: FooterProps) {
  return (
    <footer dir="rtl" className="rounded-panel bg-primary px-6 py-10 text-white">
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand */}
        <div className="space-y-3">
          <h2 dir="ltr" className="text-xl font-bold">
            EVENTS BOX
          </h2>
          <p className="text-sm leading-relaxed text-white/90">{tagline}</p>
        </div>

        {/* Quick links */}
        <nav aria-label="روابط سريعة" className="space-y-3">
          <h2 className="font-bold">روابط سريعة</h2>
          {links.map((item) => (
            <Link key={item.to} to={item.to} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Customer service */}
        <nav aria-label="خدمة العملاء" className="space-y-3">
          <h2 className="font-bold">خدمة العملاء</h2>
          {serviceLinks.map((item) => (
            <Link key={item.label} to={item.to} className={linkClass}>
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Contact */}
        <div className="space-y-3">
          <h2 className="font-bold">معلومات الاتصال</h2>
          {phone && (
            <a href={`tel:${phone}`} dir="ltr" className={`${linkClass} text-end`}>
              {phone}
            </a>
          )}
          {email && (
            <a href={`mailto:${email}`} dir="ltr" className={`${linkClass} text-end`}>
              {email}
            </a>
          )}
          {address && (
            <p dir="ltr" className="text-end text-sm text-white/90">
              {address}
            </p>
          )}
        </div>
      </div>

      <div className="mt-8 border-t border-white/20 pt-5 text-center text-xs text-white/80">
        جميع الحقوق محفوظة © {new Date().getFullYear()} EVENTS BOX
      </div>
    </footer>
  );
}
