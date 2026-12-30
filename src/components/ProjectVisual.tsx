import { motion } from "framer-motion";
import type { ProjectVisual as VisualKind } from "../types";

interface VisualProps {
  kind: VisualKind;
  active: boolean;
}

const nodes = ["NL", "Intent", "NER", "Link", "MDX"];

function Pipeline({ active }: { active: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <div className="flex w-full max-w-[420px] items-center">
        {nodes.map((node, index) => (
          <div key={node} className="flex flex-1 items-center last:flex-none">
            <motion.div
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border font-mono text-[10px] sm:h-14 sm:w-14 sm:text-[11px]"
              animate={{
                borderColor: active ? "rgba(255,77,46,0.7)" : "rgba(255,255,255,0.14)",
                backgroundColor: active ? "rgba(255,77,46,0.12)" : "rgba(255,255,255,0.02)",
              }}
              transition={{ delay: active ? index * 0.08 : 0, duration: 0.4 }}
            >
              {node}
            </motion.div>
            {index < nodes.length - 1 ? (
              <div className="relative mx-1 h-px flex-1 bg-white/10">
                <motion.div
                  className="absolute inset-y-0 left-0 bg-accent"
                  animate={{ width: active ? "100%" : "0%" }}
                  transition={{ delay: active ? index * 0.08 + 0.05 : 0, duration: 0.3 }}
                />
              </div>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}

const appointments = [
  { day: "Mon 12", title: "Pediatrician", tag: "Health" },
  { day: "Wed 14", title: "Parent-teacher meeting", tag: "School" },
  { day: "Sat 17", title: "Car insurance renewal", tag: "Car" },
];

function Calendar({ active }: { active: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <div className="w-full max-w-[340px] space-y-2">
        {appointments.map((item, index) => (
          <motion.div
            key={item.title}
            className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2.5"
            animate={{ x: active ? 0 : index % 2 === 0 ? -6 : 6, borderColor: active && index === 0 ? "rgba(255,77,46,0.6)" : "rgba(255,255,255,0.1)" }}
            transition={{ delay: active ? index * 0.08 : 0, duration: 0.45 }}
          >
            <span className="w-14 shrink-0 font-mono text-[11px] text-muted">{item.day}</span>
            <span className="flex-1 truncate text-[13px]">{item.title}</span>
            <span className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] text-muted">{item.tag}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const pieces: Record<number, string> = {
  3: "♛", 4: "♚", 11: "♟", 12: "♟", 21: "♞", 51: "♙", 52: "♙", 59: "♕", 60: "♔", 61: "♗", 62: "♘",
};

function Board({ active }: { active: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative grid aspect-square h-[78%] grid-cols-8 overflow-hidden rounded-lg border border-white/10">
        {Array.from({ length: 64 }, (_, square) => {
          const dark = (Math.floor(square / 8) + (square % 8)) % 2 === 1;
          return (
            <div
              key={square}
              className={`flex items-center justify-center text-[clamp(10px,2.2vw,20px)] leading-none ${dark ? "bg-white/[0.07]" : "bg-white/[0.02]"} ${
                square === 52 || square === 36 ? "!bg-accent/25" : ""
              }`}
            >
              <span className={square < 32 ? "text-muted" : "text-ink"}>{pieces[square] ?? ""}</span>
            </div>
          );
        })}
        <svg className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 8 8" aria-hidden="true">
          <motion.path
            d="M4.5 6.5 L4.5 4.6"
            stroke="#ff4d2e"
            strokeWidth="0.14"
            strokeLinecap="round"
            fill="none"
            animate={{ pathLength: active ? 1 : 0 }}
            transition={{ duration: 0.6 }}
          />
          <motion.circle cx="4.5" cy="4.5" r="0.18" fill="#ff4d2e" animate={{ opacity: active ? 1 : 0 }} />
        </svg>
      </div>
    </div>
  );
}

const evaluation = [0.2, 0.3, 0.1, 0.4, 0.5, 0.3, 0.9, 1.1, -0.6, -0.4, -0.8, -0.2, 0.4, 1.6, 2.2, 2.8, 3.4];

function Evaluation({ active }: { active: boolean }) {
  const width = 320;
  const height = 140;
  const points = evaluation.map((value, index) => {
    const x = (index / (evaluation.length - 1)) * width;
    const y = height / 2 - (value / 4) * (height / 2);
    return `${x.toFixed(1)},${y.toFixed(1)}`;
  });
  const blunder = 8;
  const blunderX = (blunder / (evaluation.length - 1)) * width;
  const blunderY = height / 2 - ((evaluation[blunder] ?? 0) / 4) * (height / 2);
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full max-w-[420px]" aria-hidden="true">
        <line x1="0" x2={width} y1={height / 2} y2={height / 2} stroke="rgba(255,255,255,0.12)" strokeDasharray="3 4" />
        <motion.polyline
          points={points.join(" ")}
          fill="none"
          stroke="#eeece7"
          strokeWidth="1.6"
          strokeLinejoin="round"
          initial={false}
          animate={{ pathLength: active ? 1 : 0.6 }}
          transition={{ duration: 0.9 }}
        />
        <motion.circle cx={blunderX} cy={blunderY} r="5" fill="#ff4d2e" animate={{ scale: active ? [1, 1.6, 1] : 1 }} transition={{ duration: 0.8 }} />
        <text x={blunderX + 9} y={blunderY + 4} fill="#ff4d2e" fontSize="11" fontFamily="Geist Mono, monospace">
          ?? blunder
        </text>
      </svg>
    </div>
  );
}

const layers = [
  { depth: 0, colour: "#7f8c8d" },
  { depth: 0.22, colour: "#f4d03f" },
  { depth: 0.38, colour: "#7f8c8d" },
  { depth: 0.52, colour: "#5dade2" },
  { depth: 0.6, colour: "#7f8c8d" },
  { depth: 0.74, colour: "#f4d03f" },
  { depth: 0.86, colour: "#e8daef" },
];
const gamma = [0.72, 0.78, 0.7, 0.76, 0.74, 0.3, 0.24, 0.28, 0.22, 0.7, 0.8, 0.74, 0.18, 0.15, 0.2, 0.76, 0.7, 0.78, 0.26, 0.2, 0.25, 0.1, 0.08];

function Strata({ active }: { active: boolean }) {
  const height = 140;
  const points = gamma.map((value, index) => `${(20 + value * 120).toFixed(1)},${((index / (gamma.length - 1)) * height).toFixed(1)}`);
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <svg viewBox={`0 0 320 ${height}`} className="w-full max-w-[420px]" aria-hidden="true">
        <rect x="14" y="0" width="132" height={height} fill="none" stroke="rgba(255,255,255,0.12)" />
        <motion.polyline
          points={points.join(" ")}
          fill="none"
          stroke="#eeece7"
          strokeWidth="1.6"
          strokeLinejoin="round"
          initial={false}
          animate={{ pathLength: active ? 1 : 0.55 }}
          transition={{ duration: 0.9 }}
        />
        {layers.map((layer, index) => {
          const next = layers[index + 1]?.depth ?? 1;
          return (
            <motion.rect
              key={layer.depth}
              x="170"
              width="64"
              y={layer.depth * height}
              height={(next - layer.depth) * height}
              fill={layer.colour}
              initial={false}
              animate={{ opacity: active ? 1 : 0.35, x: active ? 170 : 160 }}
              transition={{ duration: 0.5, delay: active ? index * 0.06 : 0 }}
            />
          );
        })}
        <motion.rect
          x="246"
          y={0.52 * height}
          width="8"
          height={0.08 * height}
          fill="#ff4d2e"
          animate={{ opacity: active ? 1 : 0 }}
        />
        <text x="258" y={0.52 * height + 10} fill="#ff4d2e" fontSize="11" fontFamily="Geist Mono, monospace">
          0.91
        </text>
      </svg>
    </div>
  );
}

const defects: Record<number, number> = { 3: 0.95, 14: 0.7, 15: 0.9, 22: 0.55, 38: 0.85, 41: 0.6, 47: 0.98 };

function Cells({ active }: { active: boolean }) {
  const cols = 10;
  const size = 26;
  const gap = 4;
  return (
    <div className="flex h-full w-full items-center justify-center px-6">
      <svg viewBox={`0 0 ${cols * (size + gap)} ${6 * (size + gap)}`} className="w-full max-w-[420px]" aria-hidden="true">
        {Array.from({ length: 60 }, (_, i) => {
          const x = (i % cols) * (size + gap);
          const y = Math.floor(i / cols) * (size + gap);
          const p = defects[i];
          return (
            <g key={i}>
              <rect x={x} y={y} width={size} height={size} rx="2" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.14)" />
              {p !== undefined && (
                <motion.rect
                  x={x}
                  y={y}
                  width={size}
                  height={size}
                  rx="2"
                  fill="#ff4d2e"
                  initial={false}
                  animate={{ opacity: active ? p : 0.15 }}
                  transition={{ duration: 0.5, delay: active ? (i % 7) * 0.05 : 0 }}
                />
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}

const lessons = [
  { title: "الاحتلال", year: "1830" },
  { title: "الثورة التحريرية", year: "1954" },
  { title: "الاستقلال", year: "1962" },
];

function Retrieval({ active }: { active: boolean }) {
  return (
    <div dir="rtl" lang="ar" className="flex h-full w-full flex-col items-center justify-center gap-4 px-6 font-arabic">
      <motion.div
        className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-[13px] text-ink"
        animate={{ opacity: active ? 1 : 0.7, y: active ? 0 : 4 }}
      >
        متى اندلعت الثورة التحريرية؟
      </motion.div>
      <div className="flex items-center gap-4">
        <div className="flex flex-col gap-2">
          {lessons.map((lesson, index) => (
            <motion.div
              key={lesson.year}
              className="flex h-9 w-32 items-center justify-between gap-2 rounded-md border px-2.5 text-[12px] text-muted"
              animate={{
                borderColor: active && index === 1 ? "rgba(255,77,46,0.6)" : "rgba(255,255,255,0.12)",
                x: active && index === 1 ? -6 : 0,
              }}
              transition={{ delay: active ? index * 0.1 : 0 }}
            >
              <span className={index === 1 ? "text-ink" : undefined}>{lesson.title}</span>
              <span className="font-mono text-[10px]">{lesson.year}</span>
            </motion.div>
          ))}
        </div>
        <motion.div className="h-px w-8 bg-accent" animate={{ scaleX: active ? 1 : 0.2 }} style={{ originX: 1 }} />
        <motion.div
          className="max-w-[160px] rounded-xl border border-white/10 bg-white/[0.04] p-3 text-[13px] leading-relaxed text-muted"
          animate={{ opacity: active ? 1 : 0.6 }}
        >
          اندلعت الثورة التحريرية في <span className="text-ink">أول نوفمبر 1954</span>.
          <span className="mt-1 block text-[11px] text-accent">مصدران من المنهاج</span>
        </motion.div>
      </div>
    </div>
  );
}

const species = [
  { name: "Ficus macrophylla", score: 0.81 },
  { name: "Platanus", score: 0.11 },
  { name: "Ceiba", score: 0.05 },
];

function Species({ active }: { active: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center px-8 pt-12 sm:pt-0">
      <div className="w-full max-w-[340px] space-y-2 sm:space-y-3">
        {species.map((item, index) => (
          <div key={item.name} className="space-y-1.5">
            <div className="flex justify-between font-mono text-[11px]">
              <span className={index === 0 ? "text-ink" : "text-muted"}>{item.name}</span>
              <span className="text-muted">{item.score.toFixed(2)}</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-white/[0.06]">
              <motion.div
                className={`h-full origin-left rounded-full ${index === 0 ? "bg-accent" : "bg-white/30"}`}
                animate={{ scaleX: active ? item.score : item.score * 0.4 }}
                transition={{ delay: active ? index * 0.08 : 0, duration: 0.7 }}
              />
            </div>
          </div>
        ))}
        <motion.p
          className="flex justify-between border-t border-white/10 pt-2 font-mono text-[11px] text-muted sm:pt-3"
          animate={{ opacity: active ? 1 : 0.5 }}
        >
          <span>unseen species</span>
          <span className="text-code">0.04</span>
        </motion.p>
      </div>
    </div>
  );
}

function Vault({ active }: { active: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center gap-8 px-6">
      <div className="grid grid-cols-3 gap-1.5">
        {Array.from({ length: 9 }, (_, index) => (
          <motion.div
            key={index}
            className="h-9 w-9 rounded-md border border-white/10"
            animate={{
              backgroundColor: active ? "rgba(255,255,255,0.02)" : "rgba(255,255,255,0.08)",
              filter: active ? "blur(3px)" : "blur(0px)",
            }}
            transition={{ delay: active ? index * 0.04 : 0, duration: 0.4 }}
          />
        ))}
      </div>
      <motion.div
        className="flex h-16 w-16 items-center justify-center rounded-2xl border"
        animate={{ borderColor: active ? "rgba(255,77,46,0.7)" : "rgba(255,255,255,0.14)" }}
      >
        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
          <rect x="5" y="11" width="14" height="9" rx="2" />
          <motion.path d="M8 11V8a4 4 0 0 1 8 0v3" animate={{ y: active ? 0 : -2 }} />
        </svg>
      </motion.div>
    </div>
  );
}

export function ProjectVisual({ kind, active }: VisualProps) {
  switch (kind) {
    case "pipeline":
      return <Pipeline active={active} />;
    case "calendar":
      return <Calendar active={active} />;
    case "board":
      return <Board active={active} />;
    case "evaluation":
      return <Evaluation active={active} />;
    case "cells":
      return <Cells active={active} />;
    case "strata":
      return <Strata active={active} />;
    case "retrieval":
      return <Retrieval active={active} />;
    case "species":
      return <Species active={active} />;
    case "vault":
      return <Vault active={active} />;
  }
}
