import { Outlet } from "react-router";
import { useFloatingFlowers } from "@/hooks/useFloatingFlowers";
import { useAuthStore } from "@/stores/auth.store";
import { Navbar, Footer } from "@/components/common";
import type { NavigationItem } from "@/components/common";

const navLinks: readonly NavigationItem[] = [
  { label: "الرئيسية", to: "/" },
  { label: "المناسبات", to: "/event-types" },
  { label: "الباقات", to: "/packages" },
  { label: "منتجاتنا", to: "/products" },
  { label: "من مناسباتنا", to: "/#gallery" },
];

const accountLinks: readonly NavigationItem[] = [
  { label: "محفظتي", to: "/wallet" },
  { label: "حجوزاتي", to: "/my-bookings" },
];

export default function MainLayout() {
  const signedIn = useAuthStore(
    (state) => state.isAuthenticated && state.user?.role === "CUSTOMER",
  );
  const navbarLinks = signedIn ? [...navLinks, ...accountLinks] : navLinks;

  useFloatingFlowers();

  return (
    <div className="flex min-h-dvh flex-col">
      <div className="mx-auto w-full max-w-7xl px-3 pt-3 sm:px-6">
        <Navbar links={navbarLinks} />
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
