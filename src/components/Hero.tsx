import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { profile } from "../content";
import { easeOutExpo } from "../lib/motion";
import { useScrollTo } from "../lib/smooth-scroll";
import { FieldCanvas } from "./FieldCanvas";
import { MaskLines, Magnetic } from "./primitives";
import { QueryConsole } from "./QueryConsole";

interface HeroProps {
  ready: boolean;
}

export function Hero({ ready }: HeroProps) {
  const reduce = useReducedMotion();
  const scrollTo = useScrollTo();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "28%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const enter = (delay: number) => ({
    initial: reduce ? false : ({ opacity: 0, y: 24 } as const),
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 1.1, ease: easeOutExpo, delay },
  });

  return (
    <section ref={ref} className="relative isolate min-h-[100svh] overflow-hidden pt-[68px]" aria-labelledby="hero-title">
      <FieldCanvas className="absolute inset-0 -z-10 h-full w-full" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-1/2 bg-gradient-to-b from-transparent to-bg" />
      <div className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[140px]" />

      <div className="shell grid min-h-[calc(100svh-68px)] items-center gap-12 py-12 lg:grid-cols-12 lg:gap-10">
        <motion.div className="lg:col-span-7" style={{ y: titleY, opacity: fade }}>
          <motion.div className="mb-8 flex flex-wrap items-center gap-3" {...enter(0.1)}>
            <span className="inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-ok opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
              </span>
              <span className="font-mono text-[11.5px] text-ink">{profile.role}</span>
            </span>
            <span className="label">Algiers, Algeria</span>
          </motion.div>

          <h1 id="hero-title" className="display text-[clamp(3.4rem,11vw,9.6rem)]">
            {ready || reduce ? (
              <MaskLines
                animateOnMount
                delay={0.05}
                lines={[
                  <>ABDOUN</>,
                  <>
                    Ahcene Rayan<span className="text-accent">.</span>
                  </>,
                ]}
              />
            ) : (
              <span className="invisible">
                ABDOUN
                <br />
                Ahcene Rayan.
              </span>
            )}
          </h1>

          <motion.p className="mt-8 max-w-[34ch] text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.15] tracking-tight" {...enter(0.35)}>
            I build <span className="serif-accent text-[1.12em]">language interfaces</span> to enterprise data.
          </motion.p>

          <motion.p className="mt-5 max-w-[52ch] text-[16.5px] text-muted" {...enter(0.45)}>
            {profile.intro}
          </motion.p>

          <motion.div className="mt-10 flex flex-wrap items-center gap-4" {...enter(0.55)}>
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollTo("#work")}
                data-cursor="Work"
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-ink pl-6 pr-2 text-[15px] font-medium text-bg transition-colors hover:bg-accent"
              >
                See the work
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-bg text-ink transition-transform duration-500 group-hover:rotate-90">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                    <path d="M12 5v14m0 0-6-6m6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </button>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="inline-flex h-12 items-center rounded-full border border-line-strong px-6 text-[15px] transition-colors hover:border-ink"
              >
                Get in touch
              </button>
            </Magnetic>
          </motion.div>
        </motion.div>

        <motion.div
          className="lg:col-span-5"
          initial={reduce ? false : { opacity: 0, y: 40, rotateX: 8 }}
          animate={ready ? { opacity: 1, y: 0, rotateX: 0 } : undefined}
          transition={{ duration: 1.4, ease: easeOutExpo, delay: 0.5 }}
          style={{ transformPerspective: 1200 }}
        >
          <QueryConsole />
        </motion.div>
      </div>

      <motion.div
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
        style={{ opacity: fade }}
        aria-hidden="true"
      >
        <span className="label">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-line">
          <motion.span
            className="absolute left-0 top-0 h-1/2 w-px bg-accent"
            animate={reduce ? undefined : { y: ["-100%", "200%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
      </motion.div>
    </section>
  );
}
