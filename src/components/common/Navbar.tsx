import { BrandLogo } from "./BrandLogo";
import { ThemeToggle } from "./ThemeToggle";
import { ShoppingCart } from "lucide-react";

import { Link } from "react-router";
import { motion, useMotionValue, useReducedMotion, useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { MotionValue } from "motion/react";

import type { NavbarProps } from "./navbar.types";
export type { NavbarProps, NavigationItem } from "./navbar.types";
import { useNavbar } from "@/hooks/useNavbar";
import { NavbarNavigation } from "./NavbarNavigation";
import { NavbarAccountActions } from "./NavbarAccountActions";
import { NavbarMenuToggle } from "./NavbarMenuToggle";

/**
 * Desktop (lg+): a 2px burgundy stroke that traces the navbar's bottom
 * border with reading progress: from the right edge, around the bottom-right
 * rounded corner, along the bottom edge (RTL), and around the bottom-left
 * corner. The SVG covers the border box and the path runs on the border's
 * centerline, so the stroke sits exactly on the navbar edge at any size;
 * ResizeObserver redraws it when the navbar changes size, and it scales
 * with the shrink transform.
 */
function ProgressOutline({ progress, target }: { progress: MotionValue<number>; target: React.RefObject<HTMLElement | null> }) {
  const reduceMotion = useReducedMotion();
  const full = useMotionValue(1);
  const [box, setBox] = useState({ w: 0, h: 0, r: 0 });

  useEffect(() => {
    const el = target.current;
    if (!el) return;
    const measure = () => {
      const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0;
      setBox({ w: el.offsetWidth, h: el.offsetHeight, r: radius });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [target]);

  const { w, h } = box;
  if (w < 2 || h < 2) return null;
  // Border centerline: the navbar's 1px border sits between 0 and 1px of the
  // border box, so its center is 0.5px from the outer edge.
  const x0 = 0.5;
  const x1 = w - 0.5;
  const y1 = h - 0.5;
  const r = Math.max(0, Math.min(box.r, h / 2, w / 2) - 0.5);
  // Bottom edge only: start where the right edge meets the bottom-right
  // corner, round the corner, run left along the bottom edge, and finish
  // around the bottom-left corner. Grows right to left with progress.
  const d = [
    `M ${x1} ${y1 - r}`,
    `A ${r} ${r} 0 0 1 ${x1 - r} ${y1}`,
    `H ${x0 + r}`,
    `A ${r} ${r} 0 0 1 ${x0} ${y1 - r}`,
  ].join(" ");

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${w} ${h}`}
      className="pointer-events-none absolute -inset-px hidden overflow-visible text-primary lg:block"
      style={{ width: "calc(100% + 2px)", height: "calc(100% + 2px)" }}
    >
      <motion.path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        style={{ pathLength: reduceMotion ? full : progress }}
      />
    </svg>
  );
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
  const { open, setOpen, location, user, activeSection, closeMenu, hidden, scrolled } = useNavbar(links);
  const [focusWithin, setFocusWithin] = useState(false);
  const { scrollYProgress } = useScroll();
  const reduceMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement>(null);

  // Never hide while the mobile menu is open or focus is inside the navbar.
  const effectiveHidden = hidden && !open && !focusWithin;

  return (
    <>
    <header
      ref={headerRef}
      dir="rtl"
      onFocusCapture={() => setFocusWithin(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setFocusWithin(false);
        }
      }}
      style={{
        // Layout-stable transforms only: the reserved height never changes.
        transform: effectiveHidden
          ? "translateY(calc(-100% - 1.5rem))"
          : scrolled
            ? "scale(0.97)"
            : "scale(1)",
      }}
      className={[
        "relative w-full rounded-panel lg:rounded-pill",
        "border border-accent backdrop-blur-md",
        scrolled ? "bg-page/95 shadow-sm" : "bg-page/75",
        "px-4 py-3 sm:px-6 lg:px-4 xl:px-8",
        "transition-[transform,background-color,box-shadow] duration-300 will-change-transform",
      ].join(" ")}
    >
      <div className="flex flex-wrap items-center justify-between gap-4 lg:flex-nowrap lg:justify-start lg:gap-2">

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
        <div className="flex shrink-0 items-center gap-1 lg:order-2">
          <ThemeToggle />

          {cart && (
            <Link
              to={cart.to}
              onClick={closeMenu}
              aria-label={cart.label}
              title={cart.label}
              className="eventbox-header-control lg:hidden"
            >
              <ShoppingCart size={22} aria-hidden="true" />
            </Link>
          )}

          <NavbarMenuToggle open={open} setOpen={setOpen} />
        </div>

        {/* Navigation */}
        <NavbarNavigation links={links} open={open} location={location} activeSection={activeSection} closeMenu={closeMenu} />

        {/* Account Actions */}
        <NavbarAccountActions open={open} user={user} cart={cart} register={register} account={account} closeMenu={closeMenu} />
      </div>

      {/* Scroll progress (desktop): traces the navbar's own border from the top-right corner */}
      <ProgressOutline progress={scrollYProgress} target={headerRef} />
    </header>

    {/* Scroll progress (mobile): thin line fixed at the bottom of the screen, fills right to left */}
    <motion.span
      aria-hidden="true"
      style={{ scaleX: reduceMotion ? 1 : scrollYProgress }}
      className="pointer-events-none fixed inset-x-0 bottom-0 z-50 h-0.5 origin-right rounded-full bg-primary lg:hidden"
    />
    </>
  );
}
