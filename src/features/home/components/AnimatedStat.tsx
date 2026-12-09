import { useEffect, useRef, useState } from "react";

export function AnimatedStat({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(0);

  const target = Number(value.match(/\d+/)?.[0] ?? 0);
  const prefix = value.startsWith("+") ? "+" : "";
  const suffix = value.includes("%") ? "%" : "";
  const hours = value.includes("ساعة");

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;
    let started = false;

    function start() {
      if (started) return;
      started = true;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      const duration = reduced ? 0 : 1800;
      const startTime = performance.now();

      function animate(now: number) {
        const progress = duration === 0
          ? 1
          : Math.min((now - startTime) / duration, 1);

        const eased = 1 - Math.pow(1 - progress, 3);

        setCount(Math.round(target * eased));

        if (progress < 1) {
          frame = requestAnimationFrame(animate);
        }
      }

      frame = requestAnimationFrame(animate);
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [target]);

  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">
        <bdi
          dir="ltr"
          style={{ fontVariantNumeric: "tabular-nums" }}
        >
          {prefix}{count}{suffix}
        </bdi>
        {hours && " ساعة"}
      </span>
    </span>
  );
}
