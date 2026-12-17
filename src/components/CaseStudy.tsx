import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef } from "react";
import { projects } from "../content";
import { easeOutExpo } from "../lib/motion";
import { ArrowIcon } from "./primitives";
import { ProjectVisual } from "./ProjectVisual";

interface CaseStudyProps {
  slug: string | null;
  onClose: () => void;
  onNavigate: (slug: string) => void;
}

export function CaseStudy({ slug, onClose, onNavigate }: CaseStudyProps) {
  const index = projects.findIndex((project) => project.slug === slug);
  const project = index >= 0 ? projects[index] : undefined;
  const next = projects[(index + 1) % projects.length];
  const scroller = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    scroller.current?.scrollTo({ top: 0 });
    closeButton.current?.focus({ preventScroll: true });
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          key="case-study"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-title"
          className="fixed inset-0 z-[70] bg-bg"
          initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{ clipPath: "inset(0% 0% 100% 0%)" }}
          transition={{ duration: 0.9, ease: easeOutExpo }}
        >
          <div ref={scroller} className="h-full overflow-y-auto overscroll-contain" data-lenis-prevent>
            <div className="sticky top-0 z-10 border-b border-line bg-bg/80 backdrop-blur-xl">
              <div className="shell flex h-[68px] items-center justify-between">
                <span className="label">Case study</span>
                <button
                  ref={closeButton}
                  type="button"
                  onClick={onClose}
                  className="group flex items-center gap-3 text-sm"
                  data-cursor="Close"
                >
                  Close
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-line-strong transition-transform duration-500 group-hover:rotate-90">
                    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                      <path d="M6 6l12 12M18 6 6 18" strokeLinecap="round" />
                    </svg>
                  </span>
                </button>
              </div>
            </div>

            <motion.article
              key={project.slug}
              className="shell pb-24 pt-14"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: easeOutExpo, delay: 0.25 }}
            >
              <p className="label mb-6">{project.domain}</p>
              <h2 id="case-title" className="display text-[clamp(3rem,9vw,8rem)]">
                {project.title}
              </h2>
              <p className="mt-6 max-w-[40ch] text-[clamp(1.25rem,2.2vw,1.8rem)] leading-tight tracking-tight text-muted">
                {project.tagline}
              </p>

              <dl className="mt-12 grid grid-cols-2 gap-6 border-y border-line py-6 md:grid-cols-4">
                <div>
                  <dt className="label">Role</dt>
                  <dd className="mt-1.5">{project.role}</dd>
                </div>
                <div>
                  <dt className="label">When</dt>
                  <dd className="mt-1.5">{project.year}</dd>
                </div>
                <div>
                  <dt className="label">Status</dt>
                  <dd className="mt-1.5">{project.status}</dd>
                </div>
                <div>
                  <dt className="label">Stack</dt>
                  <dd className="mt-1.5 text-muted">{project.stack.join(", ")}</dd>
                </div>
              </dl>

              {project.images && project.images.length > 0 ? (
                <div className="mt-12 grid gap-4 md:grid-cols-2">
                  {project.images.map((image, imageIndex) => (
                    <figure
                      key={image.src}
                      className={`overflow-hidden rounded-2xl border border-line bg-surface ${imageIndex === 0 ? "md:col-span-2" : ""}`}
                    >
                      <img
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        loading={imageIndex === 0 ? "eager" : "lazy"}
                        decoding="async"
                        className="block h-auto w-full"
                      />
                    </figure>
                  ))}
                </div>
              ) : (
                <div className="relative mt-12 h-[clamp(260px,42vw,520px)] overflow-hidden rounded-3xl border border-line bg-surface">
                  <div
                    className="absolute inset-0"
                    style={{ background: "radial-gradient(100% 80% at 80% 0%, rgba(255,77,46,0.14), transparent 60%)" }}
                  />
                  <div className="relative h-full">
                    <ProjectVisual kind={project.visual} active />
                  </div>
                </div>
              )}

              {project.metrics.length > 0 ? (
                <div className="mt-12 grid grid-cols-3 gap-6">
                  {project.metrics.map((metric) => (
                    <div key={metric.label} className="border-t border-line pt-5">
                      <p className="display text-[clamp(2.4rem,6vw,4.4rem)]">{metric.value}</p>
                      <p className="mt-2 text-sm text-muted">{metric.label}</p>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="mt-20 grid gap-14 lg:grid-cols-12">
                <section className="lg:col-span-4">
                  <h3 className="label mb-4">The problem</h3>
                  <p className="text-[17px] leading-relaxed">{project.problem}</p>
                </section>
                <section className="lg:col-span-8">
                  <h3 className="label mb-4">The approach</h3>
                  <ul className="space-y-5">
                    {project.approach.map((point) => (
                      <li key={point} className="flex gap-4 text-[17px] leading-relaxed">
                        <span className="mt-[0.7em] h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <h3 className="label mb-4 mt-12">The outcome</h3>
                  <ul className="space-y-3">
                    {project.outcome.map((point) => (
                      <li key={point} className="text-[17px] leading-relaxed text-muted">
                        {point}
                      </li>
                    ))}
                  </ul>
                  {project.links.length > 0 ? (
                    <div className="mt-10 flex flex-wrap gap-3">
                      {project.links.map((link) => (
                        <a
                          key={link.href}
                          href={link.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-line-strong px-5 py-2.5 text-sm hover:border-accent hover:text-accent"
                        >
                          {link.label}
                          <ArrowIcon className="h-3.5 w-3.5" />
                        </a>
                      ))}
                    </div>
                  ) : null}
                </section>
              </div>

              {next && next.slug !== project.slug ? (
                <button
                  type="button"
                  onClick={() => onNavigate(next.slug)}
                  className="group mt-28 block w-full border-t border-line pt-10 text-left"
                  data-cursor="Next"
                >
                  <span className="label">Next project</span>
                  <span className="mt-4 flex items-center justify-between gap-6">
                    <span className="display text-[clamp(2.6rem,8vw,7rem)] transition-colors duration-500 group-hover:text-accent">
                      {next.title}
                    </span>
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line-strong transition-all duration-500 group-hover:rotate-45 group-hover:border-accent group-hover:bg-accent group-hover:text-bg">
                      <ArrowIcon className="h-5 w-5" />
                    </span>
                  </span>
                </button>
              ) : null}
            </motion.article>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
