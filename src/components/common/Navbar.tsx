import { AccountMenu } from "./AccountMenu";
import { BrandLogo } from "./BrandLogo";
import { useAuthStore } from "@/stores/auth.store";
import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { Menu, ShoppingCart, X } from "lucide-react";

export interface NavigationItem {
  label: string;
  to: string;
}

export interface NavbarProps {
  links: readonly NavigationItem[];
  account?: NavigationItem;
  register?: NavigationItem;
  /** Optional cart shortcut with a badge count, as in the Figma bar. */
  cart?: NavigationItem & { count?: number };
}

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
  const [open, setOpen] = useState(false);
  const [observedSection, setObservedSection] = useState<{
    locationKey: string;
    id: string;
  } | null>(null);

  const location = useLocation();
  const user = useAuthStore((state) => state.user);

  const activeSection =
    location.pathname !== "/"
      ? ""
      : observedSection?.locationKey === location.key
        ? observedSection.id
        : location.hash.slice(1);

  // Track the visible section on the home page
  useEffect(() => {
    if (location.pathname !== "/") return;

    const sectionIds = links
      .filter((item) => item.to.startsWith("/#"))
      .map((item) => item.to.split("#")[1]);

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) => b.intersectionRatio - a.intersectionRatio
          );

        setObservedSection({
          locationKey: location.key,
          id: visibleSections[0]?.target.id ?? "",
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: [0, 0.1, 0.25, 0.5, 0.75],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [location.pathname, location.key, links]);

  const closeMenu = () => setOpen(false);

  const navigationClass = [
    "inline-flex items-center justify-center",
    "rounded-card px-4 py-2",
    "font-display text-label leading-6",
    "whitespace-nowrap",
    "transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "focus-visible:outline-primary",
  ].join(" ");

  const accountButtonClass = [
    "inline-flex min-h-11 items-center justify-center",
    "rounded-pill border-2 px-5 py-2",
    "text-center font-display text-body font-bold",
    "shadow-control",
    "transition-colors duration-200",
    "motion-reduce:transition-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "focus-visible:outline-primary",
  ].join(" ");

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
        <button
          type="button"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          onClick={() => setOpen((previous) => !previous)}
          className={[
            "inline-flex size-11 items-center justify-center",
            "rounded-card text-primary",
            "transition-colors hover:bg-primary-soft",
            "lg:hidden",
          ].join(" ")}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Navigation */}
        <nav
          aria-label="التنقل الرئيسي"
          className={[
            "w-full flex-col items-stretch gap-2",
            "lg:flex lg:w-auto lg:flex-row lg:items-center lg:gap-2",
            open ? "flex" : "hidden",
          ].join(" ")}
        >
          {links.map((item) => {
            const isSectionLink = item.to.startsWith("/#");
            const sectionId = isSectionLink
              ? item.to.split("#")[1]
              : "";

            const isSectionActive =
              isSectionLink &&
              location.pathname === "/" &&
              activeSection === sectionId;

            if (item.to === "/" || item.to === "/occasions") {
              const isActive =
                item.to === "/"
                  ? location.pathname === "/" && activeSection !== "gallery"
                  : location.pathname === "/occasions" ||
                    location.pathname.startsWith("/occasions/") ||
                    location.pathname === "/themes";

              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={[
                    navigationClass,
                    isActive
                      ? "bg-primary text-on-primary shadow-control"
                      : "text-ink hover:bg-primary hover:text-on-primary",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            }

            if (isSectionLink) {
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={closeMenu}
                  aria-current={isSectionActive ? "location" : undefined}
                  className={[
                    navigationClass,
                    isSectionActive
                      ? "bg-primary text-on-primary shadow-control"
                      : "text-ink hover:bg-primary hover:text-on-primary",
                  ].join(" ")}
                >
                  {item.label}
                </Link>
              );
            }

            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  [
                    navigationClass,
                    isActive
                      ? "bg-primary text-on-primary shadow-control"
                      : "text-ink hover:bg-primary hover:text-on-primary",
                  ].join(" ")
                }
              >
                {item.label}
              </NavLink>
            );
          })}
        </nav>

        {/* Account Actions */}
        <div
          className={[
            "w-full flex-col gap-3",
            "sm:flex-row sm:items-center",
            "lg:w-auto lg:shrink-0",
            open ? "flex" : "hidden lg:flex",
          ].join(" ")}
        >
          {/* Cart */}
          {cart && (
            <Link
              to={cart.to}
              onClick={closeMenu}
              aria-label={cart.label}
              className={[
                "relative inline-flex size-11 items-center justify-center",
                "self-center rounded-pill text-ink",
                "transition-colors hover:bg-primary-soft",
                "focus-visible:outline-2 focus-visible:outline-offset-2",
                "focus-visible:outline-primary",
              ].join(" ")}
            >
              <ShoppingCart size={22} aria-hidden="true" />
              {typeof cart.count === "number" && (
                <span
                  className={[
                    "absolute -top-1 -end-1 grid min-w-5 place-items-center",
                    "rounded-pill bg-secondary px-1",
                    "text-[11px] font-bold leading-5 text-ink",
                  ].join(" ")}
                >
                  {cart.count}
                </span>
              )}
            </Link>
          )}

          {/* Register */}
          {!user && (<Link
            to={register.to}
            onClick={closeMenu}
            className={[
              accountButtonClass,
              "border-secondary",
              "bg-primary-soft text-ink",
              "hover:border-secondary-hover",
              "hover:bg-secondary-hover",
              "hover:text-on-primary",
              "active:bg-secondary-active",
              "active:text-ink",
            ].join(" ")}
          >
            {register.label}
          </Link>)}

          {/* Login */}
          {user ? <AccountMenu /> : (<Link
            to={account.to}
            onClick={closeMenu}
            className={[
              accountButtonClass,
              "border-transparent",
              "bg-primary text-on-primary",
              "hover:bg-primary-hover",
              "active:bg-primary-active",
            ].join(" ")}
          >
            {account.label}
          </Link>)}
        </div>
      </div>
    </header>
  );
}
