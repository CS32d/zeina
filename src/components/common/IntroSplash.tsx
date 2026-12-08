import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

import introGif from "@/assets/intro/events-box-intro.gif";

const INTRO_KEY = "events-box-intro-seen-v2";
const INTRO_DURATION = 4000;

function shouldShowIntro() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return false;
  }

  try {
    return sessionStorage.getItem(INTRO_KEY) !== "true";
  } catch {
    return true;
  }
}

export default function IntroSplash({
  children,
}: {
  children: ReactNode;
}) {
  const [visible, setVisible] = useState(shouldShowIntro);
  const [loaded, setLoaded] = useState(false);

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(INTRO_KEY, "true");
    } catch {
      // Storage may be unavailable.
    }

    setVisible(false);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const timeout = window.setTimeout(
      finish,
      loaded ? INTRO_DURATION : 8000
    );

    return () => window.clearTimeout(timeout);
  }, [visible, loaded, finish]);

  return (
    <>
      <AnimatePresence initial={false}>
        {visible && (
          <motion.div
            key="website-intro"
            role="status"
            aria-label="Events Box"
            className="fixed inset-0 z-[9999] flex h-dvh w-full items-center justify-center overflow-hidden bg-[#f9f5f2]"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <img
              src={introGif}
              alt=""
              loading="eager"
              onLoad={() => setLoaded(true)}
              onError={finish}
              className="block h-full w-full select-none object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {!visible && children}
    </>
  );
}
