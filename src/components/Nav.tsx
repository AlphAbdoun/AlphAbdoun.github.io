import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { profile } from "../content";
import { useLocalTime } from "../hooks/useLocalTime";
import { easeOutExpo } from "../lib/motion";
import { useLenis, useScrollTo } from "../lib/smooth-scroll";

const links = [
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact" },
] as const;

export function Nav() {
  const scrollTo = useScrollTo();
  const lenis = useLenis();
  const time = useLocalTime(profile.timeZone);
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setScrolled(current > 40);
    setHidden(current > previous && current > 320 && !open);
  });

  useEffect(() => {
    if (open) lenis?.stop();
    else lenis?.start();
  }, [open, lenis]);

  const go = (id: string) => {
    setOpen(false);
    window.setTimeout(() => scrollTo(`#${id}`), open ? 350 : 0);
  };

  return (
    <>
      <motion.header
        className="fixed inset-x-0 top-0 z-50"
        animate={{ y: hidden ? "-110%" : "0%" }}
        transition={{ duration: 0.6, ease: easeOutExpo }}
      >
        <div
          className={`transition-colors duration-500 ${scrolled ? "border-b border-line bg-bg/70 backdrop-blur-xl" : "border-b border-transparent"}`}
        >
          <nav className="shell flex h-[68px] items-center justify-between" aria-label="Main">
            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="group flex items-baseline gap-2 text-[15px] font-medium tracking-tight"
            >
              <span className="serif-accent text-2xl text-accent transition-transform duration-500 group-hover:-rotate-6">ra</span>
              <span className="hidden sm:inline">ABDOUN Ahcene Rayan</span>
            </button>

            <div className="hidden items-center gap-8 md:flex">
              {links.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => go(link.id)}
                  className="group relative text-sm text-muted transition-colors hover:text-ink"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:origin-left group-hover:scale-x-100" />
                </button>
              ))}
            </div>

            <div className="flex items-center gap-5">
              <span className="label hidden lg:inline">
                Algiers <span className="text-ink tabular-nums">{time}</span>
              </span>
              <a
                href={profile.cvHref}
                className="hidden rounded-full border border-line-strong px-4 py-2 text-sm transition-colors hover:border-accent hover:text-accent sm:inline-flex"
              >
                Résumé
              </a>
              <button
                type="button"
                className="flex h-11 w-11 flex-col items-center justify-center gap-1.5 md:hidden"
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                onClick={() => setOpen((value) => !value)}
              >
                <motion.span className="block h-px w-6 bg-ink" animate={open ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }} />
                <motion.span className="block h-px w-6 bg-ink" animate={open ? { rotate: -45, y: -3.5 } : { rotate: 0, y: 0 }} />
              </button>
            </div>
          </nav>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col justify-end bg-surface px-6 pb-10 pt-24 md:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: easeOutExpo }}
          >
            <ul className="space-y-2">
              {links.map((link, index) => (
                <li key={link.id} className="overflow-hidden">
                  <motion.button
                    type="button"
                    onClick={() => go(link.id)}
                    className="display block text-6xl"
                    initial={{ y: "100%" }}
                    animate={{ y: "0%" }}
                    transition={{ duration: 0.8, ease: easeOutExpo, delay: 0.15 + index * 0.06 }}
                  >
                    {link.label}
                  </motion.button>
                </li>
              ))}
            </ul>
            <div className="mt-12 flex items-center justify-between border-t border-line pt-6">
              <a href={profile.cvHref} className="text-accent">
                Download résumé
              </a>
              <span className="label">Algiers {time}</span>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
