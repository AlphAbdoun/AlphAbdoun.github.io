import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import { profile } from "../content";
import { useLocalTime } from "../hooks/useLocalTime";
import { useScrollTo } from "../lib/smooth-scroll";
import { ArrowIcon, Magnetic, MaskLines, Reveal } from "./primitives";

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const scrollTo = useScrollTo();
  const time = useLocalTime(profile.timeZone);
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-12%", "0%"]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" ref={ref} className="relative overflow-hidden border-t border-line pt-28 md:pt-40" aria-labelledby="contact-title">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-[420px] w-[900px] -translate-x-1/2 rounded-full bg-accent/15 blur-[160px]" />
      <div className="shell relative">
        <Reveal className="mb-8 flex items-center gap-3">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          <span className="label">{profile.availability}</span>
        </Reveal>
        <h2 id="contact-title" className="display text-[clamp(3.2rem,11vw,10rem)]">
          <MaskLines lines={[<>Let's build</>, <span className="serif-accent text-accent">something useful.</span>]} />
        </h2>

        <div className="mt-16 grid gap-10 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <p className="label mb-3">Write to me</p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="break-all text-[clamp(1.2rem,2.6vw,2.2rem)] tracking-tight underline decoration-line-strong decoration-1 underline-offset-8 transition-colors hover:text-accent hover:decoration-accent"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={copy}
                className="rounded-full border border-line-strong px-4 py-2 font-mono text-xs transition-colors hover:border-accent hover:text-accent"
                aria-live="polite"
              >
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </Reveal>
          <Reveal className="flex flex-wrap gap-3 md:col-span-5 md:justify-end" delay={0.1}>
            {profile.socials.map((social) => (
              <Magnetic key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  className="group inline-flex h-12 items-center gap-2 rounded-full border border-line-strong px-5 text-[15px] transition-colors hover:border-ink"
                >
                  {social.label}
                  <ArrowIcon className="h-4 w-4 transition-transform duration-500 group-hover:rotate-45" />
                </a>
              </Magnetic>
            ))}
            <Magnetic>
              <a
                href={profile.cvHref}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-medium text-bg transition-colors hover:bg-accent"
              >
                Download résumé
              </a>
            </Magnetic>
          </Reveal>
        </div>
      </div>

      <motion.p
        className="display pointer-events-none mt-24 select-none whitespace-nowrap text-[clamp(5rem,19vw,19rem)] text-white/[0.04]"
        style={{ x }}
        aria-hidden="true"
      >
        ABDOUN Ahcene Rayan
      </motion.p>

      <div className="shell relative flex flex-col gap-4 border-t border-line py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <span className="font-mono text-xs">Algiers {time}</span>
        <button type="button" onClick={() => scrollTo(0)} className="text-left transition-colors hover:text-ink sm:text-right">
          Back to top
        </button>
      </div>
    </footer>
  );
}
