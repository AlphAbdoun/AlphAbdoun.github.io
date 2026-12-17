import { motion } from "framer-motion";
import { awards, skills } from "../content";
import { easeOutExpo } from "../lib/motion";
import { Reveal, SectionHeader } from "./primitives";

export function Skills() {
  return (
    <section id="skills" className="relative border-t border-line py-28 md:py-40" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeader label="Toolbox" title={[<span id="skills-title">What I reach for</span>, <span className="serif-accent text-muted">every day.</span>]} />
        <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((group, groupIndex) => (
            <Reveal key={group.name} delay={(groupIndex % 3) * 0.06} className="bg-bg p-7 transition-colors duration-500 hover:bg-surface">
              <h3 className="mb-5 flex items-center justify-between text-lg font-medium tracking-tight">
                {group.name}
                <span className="label">{group.items.length}</span>
              </h3>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((item, index) => (
                  <motion.li
                    key={item}
                    className="rounded-full border border-line px-3 py-1.5 text-[13.5px] text-muted transition-colors hover:border-accent hover:text-ink"
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: easeOutExpo, delay: 0.1 + index * 0.03 }}
                  >
                    {item}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Awards() {
  return (
    <section id="awards" className="relative border-t border-line py-28 md:py-40" aria-labelledby="awards-title">
      <div className="shell">
        <SectionHeader
          label="Competitions"
          title={[<span id="awards-title">Under pressure,</span>, <span className="serif-accent text-muted">on the leaderboard.</span>]}
          aside={<p>Datathons and hackathons across Algiers' engineering schools, now mentoring the teams that come next.</p>}
        />
        <ul className="border-t border-line">
          {awards.map((award, index) => (
            <Reveal as="li" key={award.title} delay={index * 0.05}>
              <div className="group grid grid-cols-12 items-center gap-4 border-b border-line py-7 md:py-9">
                <span
                  className={`col-span-12 text-[clamp(2.2rem,5vw,4rem)] leading-none tracking-tight md:col-span-3 ${
                    award.rank.length <= 3 ? "serif-accent text-accent" : "serif-accent text-muted"
                  }`}
                >
                  {award.rank}
                </span>
                <div className="col-span-12 md:col-span-5">
                  <h3 className="text-[clamp(1.3rem,2.2vw,1.8rem)] font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2">
                    {award.title}
                  </h3>
                  <p className="label mt-1">{award.host}</p>
                </div>
                <p className="col-span-10 text-muted md:col-span-3">{award.detail}</p>
                <span className="label col-span-2 text-right md:col-span-1">{award.year}</span>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
