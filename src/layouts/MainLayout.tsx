import { useLayoutEffect, useRef } from "react";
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
  useLayoutEffect(() => {
    const update = () => {
      document.body.classList.toggle(
        "eventbox-scrolled",
        window.scrollY > 40
      );
    };

    update();
    window.addEventListener("scroll", update, { passive: true });

    return () => {
      window.removeEventListener("scroll", update);
      document.body.classList.remove("eventbox-scrolled");
    };
  }, []);

  const shellRef = useRef<HTMLDivElement>(null);
  const navbarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const shell = shellRef.current;
    const navbar = navbarRef.current;

    if (!shell || !navbar) return;

    const measure = () => {
      shell.style.setProperty(
        "--site-header-height",
        `${navbar.getBoundingClientRect().height}px`
      );
    };

    measure();

    if (typeof ResizeObserver === "undefined") {
      window.addEventListener("resize", measure);
      return () => window.removeEventListener("resize", measure);
    }

    const observer = new ResizeObserver(measure);
    observer.observe(navbar);

    return () => observer.disconnect();
  }, []);
  const signedIn = useAuthStore(
    (state) => state.isAuthenticated && state.user?.role === "CUSTOMER",
  );
  const navbarLinks = signedIn ? [...navLinks, ...accountLinks] : navLinks;

  useFloatingFlowers();

  return (
    <div ref={shellRef} className="site-layout-frame flex min-h-dvh flex-col">
      <div ref={navbarRef} data-eventbox-fixed-navbar className="sticky top-0 z-50 mx-auto w-full max-w-7xl px-3 pt-3 sm:px-6">
        <Navbar
          links={navbarLinks}
          cart={signedIn ? { label: "سلة الحجز", to: "/booking" } : undefined}
        />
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
