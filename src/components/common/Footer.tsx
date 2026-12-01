import { FooterSocialLinks } from "./FooterSocialLinks";
import "./footer.css";
import { Link } from "react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import type { NavigationItem } from "./Navbar";

export interface FooterProps {
  links: readonly NavigationItem[];
  /** "خدمة العملاء" column links. */
  serviceLinks?: readonly NavigationItem[];
  email?: string;
  phone?: string;
  address?: string;
  tagline?: string;
  rights?: string;
}

const headingClass = "font-sans text-lg font-bold text-on-primary";

const linkClass = [
  "block text-base text-on-primary/90",
  "transition-colors hover:text-on-primary hover:underline",
].join(" ");

export function Footer({
  links,
  serviceLinks = [
    { label: "اتصل بنا", to: "#" },
    { label: "سياسة المتجر", to: "#" },
    { label: "الإرجاع والاسترداد", to: "#" },
  ],
  email,
  phone,
  address = "Wellness Ave, Health City, HC 12345",
  tagline = "لكل مناسبة تفاصيلها الخاصة.",
  rights = "جميع الحقوق محفوظة.",
}: FooterProps) {
  return (
    <footer
      dir="rtl"
      className="w-full border-t border-accent bg-primary text-on-primary"
    >
      <div className="mx-auto w-full max-w-7xl px-4 pt-16 pb-12 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="space-y-4">
            <h2 dir="ltr" className="text-end font-sans text-xl font-bold">
              EVENTS BOX
            </h2>
            <p className="text-base leading-relaxed text-on-primary/90">
              {tagline}
            </p>
            <FooterSocialLinks />
          </div>

          {/* Quick links */}
          <nav aria-label="روابط سريعة" className="space-y-4">
            <h2 className={headingClass}>روابط سريعة</h2>
            {links.map((item) => (
              <Link key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Customer service */}
          <nav aria-label="خدمة العملاء" className="space-y-4">
            <h2 className={headingClass}>خدمة العملاء</h2>
            {serviceLinks.map((item) => (
              <Link key={item.label} to={item.to} className={linkClass}>
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Contact */}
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
        </div>
      </div>

      <div className="border-t border-on-primary/20 py-5">
        <p className="text-center text-sm text-on-primary/80">{rights}</p>
      </div>
    </footer>
  );
}
