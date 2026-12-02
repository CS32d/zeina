import { Outlet } from "react-router";
import { useFloatingFlowers } from "@/hooks/useFloatingFlowers";
import { Navbar, Footer } from "@/components/common";
import type { NavigationItem } from "@/components/common";

const navLinks: readonly NavigationItem[] = [
  { label: "الرئيسية", to: "/" },
  { label: "المناسبات", to: "/occasions" },
  { label: "الباقات", to: "/packages" },
  { label: "منتجاتنا", to: "/products" },
  { label: "مناسباتنا", to: "/#gallery" },
];

export default function MainLayout() {
  useFloatingFlowers();

  return (
    <div className="flex min-h-dvh flex-col">
      <div className="mx-auto w-full max-w-7xl px-3 pt-3 sm:px-6">
        <Navbar links={navLinks} />
      </div>

      <main className="flex-1">
        <Outlet />
      </main>

      <Footer
        links={navLinks}
        email="support@healnature.com"
        phone="123-4567"
      />
    </div>
  );
}
