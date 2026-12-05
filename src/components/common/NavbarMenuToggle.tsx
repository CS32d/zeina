import { Menu, X } from "lucide-react";

import type { useNavbar } from "@/hooks/useNavbar";

export function NavbarMenuToggle({ open, setOpen }: Pick<ReturnType<typeof useNavbar>, "open" | "setOpen">) {
  return (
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
  );
}
