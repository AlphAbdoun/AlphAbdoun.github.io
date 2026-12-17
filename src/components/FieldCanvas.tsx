import { useEffect, useRef } from "react";

interface Point {
  baseX: number;
  baseY: number;
  phase: number;
}

const SPACING = 34;
const RADIUS = 160;

export function FieldCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pointer = { x: -9999, y: -9999, targetX: -9999, targetY: -9999 };
    let points: Point[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let running = false;

    const build = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.floor(width * ratio);
      canvas.height = Math.floor(height * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      points = [];
      for (let y = SPACING / 2; y < height; y += SPACING) {
        for (let x = SPACING / 2; x < width; x += SPACING) {
          points.push({ baseX: x, baseY: y, phase: Math.random() * Math.PI * 2 });
        }
      }
    };

    const draw = (time: number) => {
      context.clearRect(0, 0, width, height);
      pointer.x += (pointer.targetX - pointer.x) * 0.12;
      pointer.y += (pointer.targetY - pointer.y) * 0.12;
      const t = time * 0.0006;

      for (const point of points) {
        const wave = Math.sin(point.baseX * 0.012 + t * 2) * Math.cos(point.baseY * 0.014 - t) * 4;
        let x = point.baseX + wave;
        let y = point.baseY + Math.sin(t + point.phase) * 1.5;
        const dx = x - pointer.x;
        const dy = y - pointer.y;
        const distance = Math.hypot(dx, dy);
        let influence = 0;

        if (distance < RADIUS) {
          influence = 1 - distance / RADIUS;
          // Ease the push so points near the edge of the radius barely move.
          const push = influence * influence * 26;
          x += (dx / (distance || 1)) * push;
          y += (dy / (distance || 1)) * push;
        }

        const verticalFade = Math.min(1, Math.max(0, 1 - point.baseY / height) * 1.4);
        const alpha = 0.08 + verticalFade * 0.18 + influence * 0.7;
        const size = 1 + influence * 1.8;
        context.fillStyle = influence > 0.25 ? `rgba(255,77,46,${alpha})` : `rgba(238,236,231,${alpha})`;
        context.fillRect(x - size / 2, y - size / 2, size, size);
      }

      if (running) frame = requestAnimationFrame(draw);
    };

    const start = () => {
      if (running || reduce) return;
      running = true;
      frame = requestAnimationFrame(draw);
    };

    const stop = () => {
      running = false;
      cancelAnimationFrame(frame);
    };

    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.targetX = event.clientX - rect.left;
      pointer.targetY = event.clientY - rect.top;
    };

    const onLeave = () => {
      pointer.targetX = -9999;
      pointer.targetY = -9999;
    };

    build();
    if (reduce) draw(0);

    const resizeObserver = new ResizeObserver(() => {
      build();
      if (reduce) draw(0);
    });
    resizeObserver.observe(canvas);

    const visibility = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) start();
      else stop();
    });
    visibility.observe(canvas);

    window.addEventListener("pointermove", onPointer, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      stop();
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
