import { useLayoutEffect, useRef } from "react";

export function useRtlCarousel(step: number) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (scrollerRef.current) {
      scrollerRef.current.scrollLeft = 0;
    }
  }, []);

  const scrollByCard = (direction: 1 | -1) => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    scrollerRef.current?.scrollBy({
      left: direction * -step,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return {
    scrollerRef,
    onPrev: () => scrollByCard(-1),
    onNext: () => scrollByCard(1),
  };
}
