import { useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useState } from "react";
import { About } from "./components/About";
import { CaseStudy } from "./components/CaseStudy";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Nav } from "./components/Nav";
import { PointerGlow } from "./components/PointerGlow";
import { hasSeenIntro, Preloader } from "./components/Preloader";
import { ScrollProgress } from "./components/ScrollProgress";
import { Awards, Skills } from "./components/Skills";
import { Work } from "./components/Work";
import { marquee, projects } from "./content";
import { usePointerFine } from "./hooks/usePointerFine";
import { SmoothScroll, useLenis } from "./lib/smooth-scroll";

const CASE_PREFIX = "case-";

function slugFromHash(): string | null {
  const hash = window.location.hash.replace(/^#/, "");
  if (!hash.startsWith(CASE_PREFIX)) return null;
  const slug = hash.slice(CASE_PREFIX.length);
  return projects.some((project) => project.slug === slug) ? slug : null;
}

function setHash(value: string): void {
  try {
    const url = value ? `#${value}` : window.location.pathname + window.location.search;
    window.history.replaceState(null, "", url);
  } catch {
    /* history can be locked inside sandboxed frames */
  }
}

function Page() {
  const lenis = useLenis();
  const pointerFine = usePointerFine();
  const reduceMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    return reduce || hasSeenIntro();
  });
  const [openSlug, setOpenSlug] = useState<string | null>(() => slugFromHash());

  const finishIntro = useCallback(() => setIntroDone(true), []);

  const open = useCallback((slug: string) => {
    setOpenSlug(slug);
    setHash(`${CASE_PREFIX}${slug}`);
  }, []);

  const close = useCallback(() => {
    setOpenSlug(null);
    setHash("");
  }, []);

  useEffect(() => {
    const onHash = () => setOpenSlug(slugFromHash());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const locked = Boolean(openSlug) || !introDone;
    if (locked) lenis?.stop();
    else lenis?.start();
    document.documentElement.style.overflow = locked ? "hidden" : "";
  }, [openSlug, introDone, lenis]);

  return (
    <>
      <a
        href="#work"
        className="fixed left-4 top-4 z-[120] -translate-y-24 rounded-full bg-ink px-4 py-2 text-sm text-bg focus:translate-y-0"
      >
        Skip to work
      </a>
      {introDone ? null : <Preloader onDone={finishIntro} />}
      {pointerFine && !reduceMotion ? <PointerGlow /> : null}
      <ScrollProgress />
      <Nav />
      <main>
        <Hero ready={introDone} />
        <Marquee items={marquee} />
        <Work onOpen={open} />
        <Experience />
        <About />
        <Skills />
        <Awards />
      </main>
      <Contact />
      <CaseStudy slug={openSlug} onClose={close} onNavigate={open} />
      <div className="grain" aria-hidden="true" />
    </>
  );
}

export default function App() {
  return (
    <SmoothScroll>
      <Page />
    </SmoothScroll>
  );
}
