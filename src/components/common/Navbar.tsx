import { useState } from "react";
import { Link, NavLink } from "react-router";
import { Menu, X } from "lucide-react";

export interface NavigationItem {
  label: string;
  to: string;
}

export interface NavbarProps {
  links: readonly NavigationItem[];
  account?: NavigationItem;
}

export function Navbar({
  links,
  account = {
    label: "تسجيل الدخول",
    to: "/login",
  },
}: NavbarProps) {
  const [open, setOpen] = useState(false);

  return (
    <header className="rounded-panel border border-border bg-page px-5 py-3">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <Link
          to="/"
          dir="ltr"
          className="text-xl font-bold text-plum"
        >
          EVENT BOX
        </Link>

        <button
          type="button"
          aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="rounded-card p-2 text-primary lg:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>

        <nav
          aria-label="التنقل الرئيسي"
          className={[
            "w-full flex-col gap-2 lg:flex lg:w-auto lg:flex-row",
            open ? "flex" : "hidden",
          ].join(" ")}
        >
          {links.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                [
                  "rounded-card px-4 py-2 text-caption font-semibold",
                  isActive
                    ? "bg-primary text-on-primary"
                    : "text-ink hover:bg-primary-soft",
                ].join(" ")
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <Link
          to={account.to}
          className="rounded-control bg-primary px-5 py-2 text-center font-semibold text-on-primary hover:bg-primary-hover"
        >
          {account.label}
        </Link>
      </div>
    </header>
  );
}
