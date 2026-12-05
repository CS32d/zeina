import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";

import introVideo from "@/assets/intro/events-box-intro.mp4";

const INTRO_KEY = "events-box-intro-seen-v1";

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
  const started = useRef(false);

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

    const startupTimeout = window.setTimeout(() => {
      if (!started.current) finish();
    }, 8000);

    const safetyTimeout = window.setTimeout(finish, 25000);

    return () => {
      window.clearTimeout(startupTimeout);
      window.clearTimeout(safetyTimeout);
    };
  }, [visible, finish]);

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
            <video
              src={introVideo}
              autoPlay
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
              className="block h-full w-full select-none object-contain"
              onPlaying={() => {
                started.current = true;
              }}
              onEnded={finish}
              onError={finish}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {!visible && children}
    </>
  );
}
