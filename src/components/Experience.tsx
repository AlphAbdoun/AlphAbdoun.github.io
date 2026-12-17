import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "../content";
import { Reveal, SectionHeader } from "./primitives";

export function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.75", "end 0.6"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section id="experience" className="relative border-t border-line py-28 md:py-40" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeader
          label="Experience"
          title={[<span id="experience-title">Where I have</span>, <span className="serif-accent text-muted">done the work.</span>]}
          aside={<p>From energy price forecasting to on-premise language assistants, now at Algeria's national energy company.</p>}
        />

        <ol ref={ref} className="relative">
          <span className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[calc(25%+7px)]" aria-hidden="true" />
          <motion.span
            className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-accent md:left-[calc(25%+7px)]"
            style={{ scaleY }}
            aria-hidden="true"
          />
          {experience.map((item, index) => (
            <li key={`${item.organization}-${item.period}`} className="relative grid gap-4 pb-16 pl-10 last:pb-0 md:grid-cols-4 md:gap-0 md:pl-0">
              <Reveal className="md:pr-10 md:text-right">
                <p className="font-mono text-sm text-ink">{item.period}</p>
                <p className="label mt-1">{item.kind}</p>
              </Reveal>
              <span
                className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-bg md:left-[25%] ${index === 0 ? "bg-accent" : "bg-faint"}`}
                aria-hidden="true"
              >
                {index === 0 ? <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-50" /> : null}
              </span>
              <Reveal className="md:col-span-3 md:pl-14" delay={0.08}>
                <h3 className="text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-tight tracking-tight">
                  {item.organization}
                </h3>
                <p className="mt-1 text-lg">
                  {item.role} <span className="text-muted">· {item.location}</span>
                </p>
                {item.points.length > 0 ? (
                  <ul className="mt-5 max-w-[64ch] space-y-2.5 text-muted">
                    {item.points.map((point) => (
                      <li key={point} className="flex gap-3">
                        <span className="mt-[0.72em] h-px w-3 shrink-0 bg-faint" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
