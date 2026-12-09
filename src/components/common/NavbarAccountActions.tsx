import { AccountMenu } from "./AccountMenu";

import { Link } from "react-router";
import { ShoppingCart } from "lucide-react";

import type { NavbarProps, NavigationItem } from "./navbar.types";
import type { useNavbar } from "@/hooks/useNavbar";

export function NavbarAccountActions({ open, user, cart, register, account, closeMenu }: Pick<ReturnType<typeof useNavbar>, "open" | "user" | "closeMenu"> & { cart?: NavbarProps["cart"]; register: NavigationItem; account: NavigationItem }) {
  const accountButtonClass = [
    "inline-flex min-h-11 items-center justify-center",
    "rounded-pill border-2 px-5 py-2 whitespace-nowrap lg:px-3 xl:px-5",
    "text-center font-display text-body font-bold",
    "shadow-control",
    "transition-colors duration-200",
    "motion-reduce:transition-none",
    "focus-visible:outline-2 focus-visible:outline-offset-2",
    "focus-visible:outline-primary",
  ].join(" ");

  return (
    <div
      className={[
        "w-full flex-col gap-3",
        "sm:flex-row sm:items-center",
        "lg:order-3 lg:w-auto lg:shrink-0 lg:gap-2",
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
            "relative hidden lg:inline-flex size-11 items-center justify-center",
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
                "text-[0.6875rem] font-bold leading-5 text-ink",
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
  );
}
