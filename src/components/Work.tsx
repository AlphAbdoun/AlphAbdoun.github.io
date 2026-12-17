import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { useState, type MouseEvent, type PointerEvent } from "react";
import { archive, projects } from "../content";
import type { Project } from "../types";
import { easeOutExpo } from "../lib/motion";
import { ArrowIcon, Reveal, SectionHeader } from "./primitives";
import { ProjectVisual } from "./ProjectVisual";

// Cards pair up as 7+5 then 5+7 so every row fills the 12 columns; an unpaired last card spans the full row.
function spanFor(index: number, total: number): string {
  if (index === total - 1 && total % 2 === 1) return "md:col-span-12";
  const wideFirst = Math.floor(index / 2) % 2 === 0;
  const isFirst = index % 2 === 0;
  return wideFirst === isFirst ? "md:col-span-7" : "md:col-span-5";
}

interface CardProps {
  project: Project;
  index: number;
  total: number;
  onOpen: (slug: string) => void;
}

function ProjectCard({ project, index, total, onOpen }: CardProps) {
  const reduce = useReducedMotion();
  const cover = project.images?.[0];
  const [hover, setHover] = useState(false);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const rotateX = useSpring(rx, { stiffness: 160, damping: 18 });
  const rotateY = useSpring(ry, { stiffness: 160, damping: 18 });

  const onMove = (event: PointerEvent<HTMLAnchorElement>) => {
    if (reduce || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    rx.set(((event.clientY - rect.top) / rect.height - 0.5) * -5);
    ry.set(((event.clientX - rect.left) / rect.width - 0.5) * 5);
  };

  const onLeave = () => {
    setHover(false);
    rx.set(0);
    ry.set(0);
  };

  return (
    <Reveal className={spanFor(index, total)} delay={(index % 2) * 0.08}>
      <motion.a
        href={`#case-${project.slug}`}
        onClick={(event: MouseEvent<HTMLAnchorElement>) => {
          event.preventDefault();
          onOpen(project.slug);
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={onLeave}
        onPointerMove={onMove}
        onFocus={() => setHover(true)}
        onBlur={() => setHover(false)}
        data-cursor="View"
        aria-label={`Open case study: ${project.title}`}
        className="group block w-full text-left"
        style={{ rotateX, rotateY, transformPerspective: 1400 }}
      >
        <div className="relative h-[clamp(240px,34vw,400px)] overflow-hidden rounded-2xl border border-line bg-surface transition-colors duration-500 group-hover:border-line-strong">
          <div
            className="absolute inset-0 opacity-60 transition-opacity duration-700 group-hover:opacity-100"
            style={{
              background:
                "radial-gradient(120% 80% at 100% 0%, rgba(255,77,46,0.12), transparent 55%), radial-gradient(90% 70% at 0% 100%, rgba(185,194,255,0.08), transparent 60%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage: "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />
          <motion.div
            className="relative h-full w-full"
            animate={{ scale: hover && !reduce ? 1.03 : 1 }}
            transition={{ duration: 0.9, ease: easeOutExpo }}
          >
            {cover?.kind === "mobile" ? (
              <img
                src={cover.src}
                alt=""
                width={cover.width}
                height={cover.height}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            ) : cover ? (
              <div className="absolute left-6 right-0 top-16 overflow-hidden rounded-tl-xl border-l border-t border-line-strong shadow-[0_24px_60px_-20px_rgba(0,0,0,0.8)] md:left-8">
                <img
                  src={cover.src}
                  alt=""
                  width={cover.width}
                  height={cover.height}
                  loading="lazy"
                  decoding="async"
                  className="block h-auto w-full min-w-[520px]"
                />
              </div>
            ) : (
              <ProjectVisual kind={project.visual} active={hover || Boolean(reduce)} />
            )}
          </motion.div>
          {cover?.kind === "mobile" ? <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-bg/40 via-transparent to-transparent" /> : null}
          <div className="absolute left-4 top-4 flex gap-2">
            <span className="rounded-full border border-line bg-bg/70 px-2.5 py-1 font-mono text-[10.5px] text-muted backdrop-blur">
              {project.status}
            </span>
          </div>
          <span className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-bg/70 text-ink backdrop-blur transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
            <ArrowIcon className="h-4 w-4" />
          </span>
        </div>
        <div className="mt-5 flex items-start justify-between gap-6">
          <div>
            <h3 className="text-[clamp(1.5rem,2.4vw,2rem)] font-medium tracking-tight">
              {project.title}
            </h3>
            <p className="mt-1.5 max-w-[56ch] text-[15px] text-muted">{project.tagline}</p>
          </div>
          <span className="label shrink-0 pt-2">{project.year}</span>
        </div>
        <p className="label mt-3">{project.domain}</p>
      </motion.a>
    </Reveal>
  );
}

function Archive() {
  return (
    <div className="mt-32">
      <Reveal className="mb-8 flex items-end justify-between gap-6 border-b border-line pb-6">
        <h3 className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-medium tracking-tight">
          More <span className="serif-accent text-muted">from the archive</span>
        </h3>
        <span className="label">{archive.length} projects</span>
      </Reveal>
      <ul>
        {archive.map((item, index) => (
          <Reveal as="li" key={item.title} delay={Math.min(index, 6) * 0.04}>
            <div className="group relative grid grid-cols-12 items-baseline gap-4 border-b border-line py-5 transition-colors">
              <span className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-surface transition-transform duration-500 ease-out group-hover:scale-y-100" />
              <span className="label col-span-3 sm:col-span-2">{item.year}</span>
              <span className="col-span-9 text-lg font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 sm:col-span-4">
                {item.title}
              </span>
              <span className="col-span-12 text-[15px] text-muted sm:col-span-4 sm:col-start-7">{item.summary}</span>
              <span className="label col-span-12 sm:col-span-2 sm:text-right">{item.domain}</span>
            </div>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

interface WorkProps {
  onOpen: (slug: string) => void;
}

export function Work({ onOpen }: WorkProps) {
  return (
    <section id="work" className="relative py-28 md:py-40" aria-labelledby="work-title">
      <div className="shell">
        <SectionHeader
          label="Selected work"
          title={[<span id="work-title">Things I built</span>, <span className="serif-accent text-muted">and shipped.</span>]}
          aside={<p>Language interfaces to enterprise data, computer vision, and the apps I build for my own family and my chess. Open any project for the full story.</p>}
        />
        <div className="grid gap-x-8 gap-y-16 md:grid-cols-12">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} total={projects.length} onOpen={onOpen} />
          ))}
        </div>
        <Archive />
      </div>
    </section>
  );
}
