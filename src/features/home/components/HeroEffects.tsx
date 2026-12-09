import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

export function HeroTypewriter({
  text,
  delay = 0,
  speed = 35,
}: {
  text: string;
  delay?: number;
  speed?: number;
}) {
  const reducedMotion = useReducedMotion();
  const [count, setCount] = useState(0);

  const letters = text.match(/\P{M}\p{M}*|\p{M}+/gu) ?? [];
  const length = letters.length;

  useEffect(() => {
    if (reducedMotion) return;

    let current = 0;
    let timer: number;

    function type() {
      current += 1;
      setCount(current);

      if (current < length) {
        timer = window.setTimeout(type, speed);
      }
    }

    timer = window.setTimeout(type, delay);

    return () => window.clearTimeout(timer);
  }, [delay, speed, length, reducedMotion]);

  const finished = reducedMotion || count >= length;

  return (
    <span className="hero-typewriter">
      <span className="sr-only">{text}</span>

      <span
        className="hero-typewriter-reserve"
        aria-hidden="true"
      >
        {text}
      </span>

      <span
        aria-hidden="true"
        className={
          finished
            ? "hero-typewriter-text"
            : "hero-typewriter-text is-typing"
        }
      >
        {finished ? text : letters.slice(0, count).join("")}
      </span>
    </span>
  );
}


export function HeroPetals() {
  useEffect(() => {
    const preference = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    const layer = document.createElement("div");
    layer.className = "hero-petal-layer";
    layer.setAttribute("aria-hidden", "true");
    document.body.appendChild(layer);

    let lastY = window.scrollY;
    let lastEmission = 0;

    const colors = [
      "#F4D5DE",
      "#E9B2C2",
      "#D993AA",
      "#BC6985",
      "#E8A6BA",
      "#A84D70",
    ];

    function createPetal(x: number, y: number, side: number) {
      if (layer.childElementCount >= 64) return;

      const petal = document.createElement("span");
      petal.className = "hero-falling-petal hero-petal-3d";

      const depth = 0.45 + Math.random() * 0.85;
      const size = (10 + Math.random() * 14) * depth;
      const drift = side * (45 + Math.random() * 170);
      const distance = 300 + Math.random() * 450;
      const rotation = 180 + Math.random() * 540;

      Object.assign(petal.style, {
        left: x + "px",
        top: y + "px",
        width: size + "px",
        height: size * 1.35 + "px",
        backgroundColor:
          colors[Math.floor(Math.random() * colors.length)],
        filter: "blur(" + (depth < 0.65 ? 0.7 : 0) + "px)",
      });

      layer.appendChild(petal);

      const animation = petal.animate(
        [
          {
            transform: "translate3d(0,0,0) rotateX(15deg) rotateY(0deg) rotateZ(0deg) scale(0.7)",
            opacity: 0,
          },
          {
            transform: `translate3d(${drift * 0.25}px,30px,40px) rotateX(45deg) rotateY(80deg) rotateZ(40deg) scale(1)`,
            opacity: 0.95,
            offset: 0.12,
          },
          {
            transform: `translate3d(${drift}px,${distance * 0.3}px,80px) rotateX(130deg) rotateY(180deg) rotateZ(${rotation * 0.3}deg)`,
            opacity: 0.95,
            offset: 0.35,
          },
          {
            transform: `translate3d(${drift * 0.45}px,${distance * 0.6}px,-40px) rotateX(230deg) rotateY(290deg) rotateZ(${rotation * 0.65}deg)`,
            opacity: 0.8,
            offset: 0.65,
          },
          {
            transform: `translate3d(${drift * 1.2}px,${distance}px,20px) rotateX(360deg) rotateY(440deg) rotateZ(${rotation}deg) scale(0.75)`,
            opacity: 0,
          },
        ],
        {
          duration: 3000 + Math.random() * 2200,
          delay: Math.random() * 180,
          easing: "linear",
          fill: "both",
        }
      );

      animation.onfinish = () => petal.remove();
    }

    function handleScroll() {
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;

      if (preference.matches || delta <= 0) return;
      if (window.innerWidth < 1024) return;

      const now = performance.now();
      if (now - lastEmission < 100) return;
      lastEmission = now;

      const count = Math.min(
        9,
        4 + Math.floor(delta / 20)
      );

      document
        .querySelectorAll<HTMLElement>("#hero .hero-corner")
        .forEach((flower) => {
          const rect = flower.getBoundingClientRect();

          if (rect.bottom <= 0 || rect.top >= innerHeight) {
            return;
          }

          const side = rect.left < innerWidth / 2 ? 1 : -1;

          for (let i = 0; i < count; i++) {
            createPetal(
              rect.left + rect.width * (0.15 + Math.random() * 0.7),
              Math.max(0, rect.top + rect.height * 0.55),
              side
            );
          }
        });
    }

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      layer.getAnimations({ subtree: true })
        .forEach(animation => animation.cancel());

      layer.remove();
    };
  }, []);

  return null;
}
