import { animate, motion, useInView, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { education, profile, stats } from "../content";
import type { Stat } from "../types";
import { Reveal, SectionHeader } from "./primitives";

function Word({ word, progress, range }: { word: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{word}</motion.span>
    </span>
  );
}

function ScrollStatement({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");

  if (reduce) {
    return <p className="text-[clamp(1.6rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-tight">{text}</p>;
  }

  return (
    <p ref={ref} className="text-[clamp(1.6rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-tight">
      {words.map((word, index) => {
        const start = index / words.length;
        return <Word key={`${word}-${index}`} word={word} progress={scrollYProgress} range={[start, start + 1 / words.length]} />;
      })}
    </p>
  );
}

function Counter({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [display, setDisplay] = useState(reduce ? stat.value : 0);

  useEffect(() => {
    if (!inView || reduce) return;
    const controls = animate(0, stat.value, {
      duration: 1.6,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (value) => setDisplay(Math.round(value)),
    });
    return () => controls.stop();
  }, [inView, reduce, stat.value]);

  return (
    <span ref={ref} className="tabular-nums">
      {stat.prefix}
      {display}
      {stat.suffix ? <span className="serif-accent text-accent">{stat.suffix}</span> : null}
    </span>
  );
}

export function About() {
  return (
    <section id="about" className="relative py-28 md:py-40" aria-labelledby="about-title">
      <div className="shell">
        <SectionHeader label="About" title={[<span id="about-title">Precise answers,</span>, <span className="serif-accent text-muted">from messy questions.</span>]} />

        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ScrollStatement text={profile.statement} />
          </div>
          <div className="lg:col-span-4">
            <Reveal className="rounded-2xl border border-line bg-surface p-6">
              <p className="label mb-4">Education</p>
              <p className="text-lg font-medium leading-snug">{education.school}</p>
              <p className="mt-2 text-muted">{education.degree}</p>
              <p className="mt-4 border-t border-line pt-4 text-sm text-muted">{education.note}</p>
              <p className="label mt-4">{education.period}</p>
            </Reveal>
          </div>
        </div>

        <dl className="mt-24 grid grid-cols-2 border-t border-line lg:grid-cols-4">
          {stats.map((stat, index) => (
            <Reveal
              key={stat.label}
              delay={index * 0.08}
              className={`border-b border-line py-8 pr-6 lg:border-b-0 ${index % 2 === 0 ? "" : "pl-6"} lg:pl-6 ${index > 0 ? "lg:border-l" : "lg:pl-0"}`}
            >
              <dt className="sr-only">{stat.label}</dt>
              <dd className="display text-[clamp(3.2rem,7vw,5.6rem)]">
                <Counter stat={stat} />
              </dd>
              <dd className="mt-3 max-w-[22ch] text-sm text-muted">{stat.label}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
