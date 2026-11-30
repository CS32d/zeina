import { Link } from "react-router";
import type { NavigationItem } from "./Navbar";

export interface FooterProps {
  links: readonly NavigationItem[];
  email?: string;
  phone?: string;
}

export function Footer({
  links,
  email,
  phone,
}: FooterProps) {
  return (
    <footer className="rounded-panel bg-plum px-6 py-10 text-white">
      <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <h2 dir="ltr" className="text-xl font-bold text-start">
            EVENT BOX
          </h2>
          <p className="text-sm leading-relaxed">
            نصنع لحظات تبقى في الذاكرة.
          </p>
        </div>

        <nav aria-label="روابط التذييل" className="space-y-3">
          <h2 className="font-bold">استكشف</h2>

          {links.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="block text-sm hover:underline"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="space-y-3">
          <h2 className="font-bold">تواصل معنا</h2>

          {email && (
            <a
              href={`mailto:${email}`}
              dir="ltr"
              className="block text-sm hover:underline"
            >
              {email}
            </a>
          )}

          {phone && (
            <a
              href={`tel:${phone}`}
              dir="ltr"
              className="block text-sm hover:underline"
            >
              {phone}
            </a>
          )}
        </div>
      </div>

      <div className="mt-8 border-t border-white/20 pt-5 text-center text-xs">
        جميع الحقوق محفوظة © {new Date().getFullYear()} Event Box
      </div>
    </footer>
  );
}
