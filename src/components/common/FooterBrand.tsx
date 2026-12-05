import { FooterSocialLinks } from "./FooterSocialLinks";
import { BrandLogo } from "./BrandLogo";

import { Link } from "react-router";

export function FooterBrand({ tagline }: { tagline: string }) {
  return (
    <div className="space-y-4">
      <Link
        to="/"
        className="inline-flex items-center transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
      >
        <BrandLogo className="brightness-0 invert" />
      </Link>
      <p className="text-base leading-relaxed text-on-primary/90">
        {tagline}
      </p>
      <FooterSocialLinks />
    </div>
  );
}
