import { useEffect } from "react";
import { useLocation } from "react-router";

const flowerSelector = [
  'img[src*="decor-floral-corner"]',
  'img[src*="decor-blossom-branch"]',
  'img[src*="decor-flower-arrangement"]',
  'img[src*="decor-meadow"]',
  'img[src*="related-meadow"]',
].join(", ");

export function useFloatingFlowers() {
  const { pathname } = useLocation();

  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const animations = new Map<Element, Animation>();

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const animation = animations.get(entry.target);

        if (!animation) return;

        if (entry.isIntersecting && !preference.matches) {
          animation.play();
        } else {
          animation.pause();
        }
      });
    });

    const clear = () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };

    const setup = () => {
      clear();

      if (preference.matches) return;

      if (
        typeof KeyframeEffect === "undefined" ||
        !("composite" in KeyframeEffect.prototype)
      ) return;

      document
        .querySelectorAll<HTMLImageElement>(flowerSelector)
        .forEach((flower, index) => {
          const direction = index % 2 === 0 ? 1 : -1;

          const animation = flower.animate(
            [
              { transform: "translateY(0px) rotate(0deg)" },
              {
                transform: `translateY(-12px) rotate(${direction * 3}deg)`,
              },
              { transform: "translateY(0px) rotate(0deg)" },
            ],
            {
              duration: 4000 + (index % 4) * 500,
              iterations: Infinity,
              easing: "ease-in-out",
              composite: "add",
            }
          );

          animation.pause();

          animations.set(flower, animation);
          observer.observe(flower);
        });
    };

    setup();

    preference.addEventListener("change", setup);

    return () => {
      clear();
      preference.removeEventListener("change", setup);
    };
  }, [pathname]);
}
