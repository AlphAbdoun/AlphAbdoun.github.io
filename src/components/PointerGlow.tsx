import { useEffect, useRef } from "react";

const FOLLOW = 0.22;
const SETTLED = 0.05;

export function PointerGlow() {
  const glow = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = glow.current;
    if (!el) return;

    let x = 0;
    let y = 0;
    let scale = 1;
    let opacity = 0;
    let targetX = 0;
    let targetY = 0;
    let targetScale = 1;
    let targetOpacity = 0;
    let last = 0;
    let frame = 0;
    let running = false;

    const tick = (now: number) => {
      const k = 1 - Math.pow(1 - FOLLOW, Math.min(64, now - last) / 16.67);
      last = now;
      x += (targetX - x) * k;
      y += (targetY - y) * k;
      scale += (targetScale - scale) * k * 0.6;
      opacity += (targetOpacity - opacity) * k * 0.5;
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      const moving =
        Math.abs(targetX - x) + Math.abs(targetY - y) > SETTLED ||
        Math.abs(targetScale - scale) + Math.abs(targetOpacity - opacity) > 0.002;
      if (moving) frame = requestAnimationFrame(tick);
      else running = false;
    };

    const wake = () => {
      if (running) return;
      running = true;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (opacity < 0.01) {
        x = targetX;
        y = targetY;
      }
      const target = event.target instanceof Element ? event.target : null;
      const lit = Boolean(target?.closest("a, button, [data-cursor]"));
      targetScale = lit ? 1.18 : 1;
      targetOpacity = lit ? 1 : 0.7;
      wake();
    };

    const onLeave = () => {
      targetOpacity = 0;
      wake();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <div
      ref={glow}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 -z-10 h-[720px] w-[720px] rounded-full opacity-0 will-change-transform"
      style={{
        background:
          "radial-gradient(circle at center, rgba(255,77,46,0.13) 0%, rgba(255,120,80,0.06) 28%, rgba(185,194,255,0.025) 48%, transparent 66%)",
      }}
    />
  );
}
