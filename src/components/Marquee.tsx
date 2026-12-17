import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from "framer-motion";
import { useRef } from "react";

interface MarqueeProps {
  items: string[];
  baseVelocity?: number;
}

function wrap(min: number, max: number, value: number): number {
  const range = max - min;
  return ((((value - min) % range) + range) % range) + min;
}

export function Marquee({ items, baseVelocity = -2.2 }: MarqueeProps) {
  const reduce = useReducedMotion();
  const offset = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smooth = useSpring(velocity, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [0, 1000], [0, 4], { clamp: false });
  const x = useTransform(offset, (value) => `${wrap(-50, 0, value)}%`);
  const direction = useRef(1);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = direction.current * baseVelocity * (delta / 1000);
    const boost = factor.get();
    if (boost < 0) direction.current = -1;
    else if (boost > 0) direction.current = 1;
    move += direction.current * move * Math.abs(boost);
    offset.set(offset.get() + move);
  });

  const row = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-line py-6" aria-label="Tools I work with">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-bg to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-bg to-transparent" />
      <motion.div className="flex w-max whitespace-nowrap" style={{ x }}>
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
            {row.map((item, index) => (
              <span key={`${copy}-${index}`} className="flex items-center">
                <span
                  className={`px-6 text-[clamp(1.6rem,3.4vw,2.8rem)] tracking-tight ${index % 3 === 1 ? "serif-accent text-muted" : "font-medium"}`}
                >
                  {item}
                </span>
                <span className="h-2 w-2 rotate-45 bg-accent" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
