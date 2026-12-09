import { Link, NavLink } from "react-router";

import type { NavbarProps } from "./navbar.types";
import type { useNavbar } from "@/hooks/useNavbar";

export function NavbarNavigation({ links, open, location, activeSection, closeMenu }: Pick<NavbarProps, "links"> & Pick<ReturnType<typeof useNavbar>, "open" | "location" | "activeSection" | "closeMenu">) {
  const navigationClass = [
    "inline-flex items-center justify-center",
    "rounded-card px-4 py-2 lg:px-2 xl:px-4",
    "font-display text-label leading-6",
    "whitespace-nowrap",
    "transition-colors duration-200",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "focus-visible:outline-primary",
  ].join(" ");

  return (
    <nav
      aria-label="التنقل الرئيسي"
      className={[
        "w-full flex-col items-stretch gap-2",
        "lg:order-1 lg:flex lg:w-auto lg:flex-1 lg:flex-row lg:items-center lg:justify-center lg:gap-1 xl:gap-2",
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

        if (item.to === "/" || item.to === "/event-types") {
          const isActive =
            item.to === "/"
              ? location.pathname === "/" && activeSection !== "gallery"
              : location.pathname === "/event-types" ||
                location.pathname.startsWith("/event-types/");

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
  );
}
