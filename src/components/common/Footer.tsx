import { FooterBrand } from "./FooterBrand";
import { FooterQuickLinks } from "./FooterQuickLinks";
import { FooterServiceLinks } from "./FooterServiceLinks";
import { FooterContact } from "./FooterContact";
import { FooterRights } from "./FooterRights";

import "./footer.css";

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
          <FooterBrand tagline={tagline} />

          {/* Quick links */}
          <FooterQuickLinks links={links} />

          {/* Customer service */}
          <FooterServiceLinks serviceLinks={serviceLinks} />

          {/* Contact */}
          <FooterContact phone={phone} email={email} address={address} />
        </div>
      </div>

      <FooterRights rights={rights} />
    </footer>
  );
}
