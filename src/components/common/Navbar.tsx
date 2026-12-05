import { BrandLogo } from "./BrandLogo";

import { Link } from "react-router";

import type { NavbarProps } from "./navbar.types";
export type { NavbarProps, NavigationItem } from "./navbar.types";
import { useNavbar } from "@/hooks/useNavbar";
import { NavbarNavigation } from "./NavbarNavigation";
import { NavbarAccountActions } from "./NavbarAccountActions";
import { NavbarMenuToggle } from "./NavbarMenuToggle";

export function Navbar({
  links,
  account = {
    label: "تسجيل الدخول",
    to: "/login",
  },
  register = {
    label: "إنشاء حساب",
    to: "/register",
  },
  cart,
}: NavbarProps) {
  const { open, setOpen, location, user, activeSection, closeMenu } = useNavbar(links);

  return (
    <header
      dir="rtl"
      className={[
        "w-full rounded-panel lg:rounded-pill",
        "border border-accent bg-page",
        "px-4 py-3 sm:px-6 lg:px-10",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 lg:flex-nowrap">

        {/* Brand */}
        <Link
          to="/"
          dir="ltr"
          onClick={closeMenu}
          className="shrink-0"
        >
          <BrandLogo />
        </Link>

        {/* Mobile Menu Button */}
        <NavbarMenuToggle open={open} setOpen={setOpen} />

        {/* Navigation */}
        <NavbarNavigation links={links} open={open} location={location} activeSection={activeSection} closeMenu={closeMenu} />

        {/* Account Actions */}
        <NavbarAccountActions open={open} user={user} cart={cart} register={register} account={account} closeMenu={closeMenu} />
      </div>
    </header>
  );
}
