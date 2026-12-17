import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { consoleExamples, pipelineSteps } from "../content";
import { easeOutExpo } from "../lib/motion";

type Phase = "typing" | "pipeline" | "result";

const KEYWORDS = /\b(SELECT|ON|COLUMNS|ROWS|FROM|WHERE|MEMBERS|TOPCOUNT)\b/;

function highlight(source: string): ReactNode[] {
  const tokens = source.split(/(\[[^\]]+\]|&|\b\d+\b|\b[A-Z]{2,}\b)/g);
  return tokens.map((token, index) => {
    if (!token) return null;
    if (token.startsWith("[")) return <span key={index} className="mdx-id">{token}</span>;
    if (KEYWORDS.test(token)) return <span key={index} className="mdx-kw">{token}</span>;
    if (/^\d+$/.test(token)) return <span key={index} className="mdx-num">{token}</span>;
    return <span key={index}>{token}</span>;
  });
}

export function QueryConsole() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const [example, setExample] = useState(0);
  const [typed, setTyped] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [step, setStep] = useState(-1);

  const current = consoleExamples[example] ?? consoleExamples[0]!;

  useEffect(() => {
    if (reduce) {
      setTyped(current.question.length);
      setStep(pipelineSteps.length - 1);
      setPhase("result");
      return;
    }
    if (!inView) return;

    let timer = 0;
    if (phase === "typing") {
      if (typed < current.question.length) {
        timer = window.setTimeout(() => setTyped((value) => value + 1), 26 + Math.random() * 40);
      } else {
        timer = window.setTimeout(() => setPhase("pipeline"), 420);
      }
    } else if (phase === "pipeline") {
      if (step < pipelineSteps.length - 1) {
        timer = window.setTimeout(() => setStep((value) => value + 1), 170);
      } else {
        timer = window.setTimeout(() => setPhase("result"), 260);
      }
    } else {
      timer = window.setTimeout(() => {
        setExample((value) => (value + 1) % consoleExamples.length);
        setTyped(0);
        setStep(-1);
        setPhase("typing");
      }, 4200);
    }
    return () => window.clearTimeout(timer);
  }, [current.question.length, inView, phase, reduce, step, typed]);

  return (
    <div
      ref={ref}
      className="relative overflow-hidden rounded-2xl border border-line bg-surface/80 shadow-[0_40px_120px_-40px_rgba(255,77,46,0.25)] backdrop-blur-md"
    >
      <div className="flex items-center justify-between border-b border-line px-4 py-3">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/10" />
        </div>
        <span className="label">cube-assistant</span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] text-ok">
          <span className="h-1.5 w-1.5 rounded-full bg-ok" />
          on-prem
        </span>
      </div>

      <div className="space-y-5 p-5 sm:p-6">
        <div>
          <p className="label mb-2">Question</p>
          <p className="min-h-[3.2em] text-[17px] leading-snug text-ink" aria-live="polite">
            {current.question.slice(0, typed)}
            {phase === "typing" ? <span className="caret ml-0.5 inline-block h-[1.05em] w-[2px] translate-y-[3px] bg-accent" /> : null}
          </p>
        </div>

        <div>
          <p className="label mb-2">Pipeline</p>
          <ol className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
            {pipelineSteps.map((name, index) => {
              const done = index <= step;
              const active = index === step && phase === "pipeline";
              return (
                <li
                  key={name}
                  className={`relative overflow-hidden rounded-md border px-1.5 py-2 text-center font-mono text-[10.5px] transition-colors duration-300 ${
                    done ? "border-accent/50 text-ink" : "border-line text-faint"
                  }`}
                >
                  <motion.span
                    className="absolute inset-0 origin-left bg-accent-soft"
                    initial={false}
                    animate={{ scaleX: done ? 1 : 0 }}
                    transition={{ duration: 0.35, ease: easeOutExpo }}
                  />
                  <span className={`relative ${active ? "text-accent" : ""}`}>{name}</span>
                </li>
              );
            })}
          </ol>
        </div>

        <div>
          <p className="label mb-2">MDX</p>
          <div className="relative min-h-[8.6em] rounded-lg border border-line bg-bg/70 p-4">
            <AnimatePresence mode="wait">
              {phase === "result" ? (
                <motion.pre
                  key={example}
                  className="overflow-x-auto whitespace-pre font-mono text-[12px] leading-relaxed text-muted sm:text-[12.5px]"
                  initial={{ opacity: 0, y: 8, filter: "blur(6px)" }}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  exit={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                  transition={{ duration: 0.6, ease: easeOutExpo }}
                >
                  {highlight(current.mdx)}
                </motion.pre>
              ) : (
                <motion.div key="wait" className="flex h-full items-center gap-2 font-mono text-[12px] text-faint" exit={{ opacity: 0 }}>
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-faint" />
                  waiting for the question
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      <p className="border-t border-line px-5 py-3 font-mono text-[11px] text-faint">Illustrative queries on a sample cube</p>
    </div>
  );
}
