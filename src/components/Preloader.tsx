import { animate, motion, useMotionValue, useReducedMotion, useTransform } from "framer-motion";
import { useEffect, useState } from "react";
import { easeOutExpo } from "../lib/motion";

interface PreloaderProps {
  onDone: () => void;
}

const SESSION_KEY = "ra-intro-seen";

export function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem(SESSION_KEY) === "1";
  } catch {
    return false;
  }
}

function markIntroSeen(): void {
  try {
    window.sessionStorage.setItem(SESSION_KEY, "1");
  } catch {
    /* storage can be unavailable in sandboxed frames */
  }
}

export function Preloader({ onDone }: PreloaderProps) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const progress = useMotionValue(0);
  const rounded = useTransform(progress, (value) => Math.round(value).toString().padStart(3, "0"));
  const barScale = useTransform(progress, [0, 100], [0, 1]);

  useEffect(() => {
    if (reduce || hasSeenIntro()) {
      setVisible(false);
      onDone();
      return;
    }
    const controls = animate(progress, 100, {
      duration: 1.6,
      ease: [0.65, 0, 0.35, 1],
      onComplete: () => {
        markIntroSeen();
        window.setTimeout(() => setVisible(false), 180);
      },
    });
    return () => controls.stop();
  }, [onDone, progress, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-bg p-[clamp(18px,4vw,48px)]"
      initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
      animate={visible ? undefined : { clipPath: "inset(0% 0% 100% 0%)" }}
      transition={{ duration: 1, ease: easeOutExpo }}
      onAnimationComplete={() => {
        if (!visible) onDone();
      }}
      style={{ pointerEvents: visible ? "auto" : "none" }}
      aria-hidden="true"
    >
      <div className="flex items-center justify-between">
        <span className="label">Ahcene Rayan Abdoun</span>
        <span className="label">AI Engineer</span>
      </div>
      <div className="flex items-end justify-between gap-6">
        <motion.span className="display font-mono text-[clamp(4rem,16vw,13rem)] font-medium tabular-nums text-ink">
          {rounded}
        </motion.span>
        <span className="serif-accent mb-4 hidden text-[clamp(1.4rem,3vw,2.4rem)] text-muted sm:block">
          loading the model
        </span>
      </div>
      <motion.div className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-accent" style={{ scaleX: barScale }} />
    </motion.div>
  );
}
