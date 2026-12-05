import { Link } from "react-router";

import type { NavigationItem } from "./Navbar";
const headingClass = "font-sans text-lg font-bold text-on-primary";

const linkClass = [
  "block text-base text-on-primary/90",
  "transition-colors duration-300 hover:text-secondary focus-visible:text-secondary motion-safe:transition-[color,transform] motion-safe:hover:-translate-x-1",
].join(" ");

export function FooterServiceLinks({ serviceLinks }: { serviceLinks: readonly NavigationItem[] }) {
  return (
    <nav aria-label="خدمة العملاء" className="space-y-4">
      <h2 className={headingClass}>خدمة العملاء</h2>
      {serviceLinks.map((item) => (
        <Link key={item.label} to={item.to} className={linkClass}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
