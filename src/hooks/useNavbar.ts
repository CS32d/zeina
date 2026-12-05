import { useAuthStore } from "@/stores/auth.store";
import { useEffect, useState } from "react";
import { useLocation } from "react-router";

import type { NavigationItem } from "@/components/common/navbar.types";

export function useNavbar(links: readonly NavigationItem[]) {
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

  return { open, setOpen, location, user, activeSection, closeMenu };
}
