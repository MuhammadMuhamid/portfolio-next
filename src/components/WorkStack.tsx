"use client";
import Link from "next/link";
import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { projects, type Project } from "@/data/site";
import Cover from "./Cover";

function Card({ p, i, n, progress }: { p: Project; i: number; n: number; progress: MotionValue<number> }) {
  const start = i / n;
  const scale = useTransform(progress, [start, 1], [1, 1 - (n - i) * 0.035]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / n)], [0, i === n - 1 ? 0 : 0.45]);
  return (
    <div className="sticky top-24 flex items-start justify-center pb-8 lg:h-[calc(100vh-7rem)]" style={{ paddingTop: `${i * 14}px` }}>
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className="relative w-full overflow-hidden rounded-[2rem] border border-white/10 bg-ink-2"
      >
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full opacity-30 blur-[90px]" style={{ background: p.accent }} />
        <div className="relative grid gap-8 p-6 sm:p-10 lg:grid-cols-[1fr_1.25fr] lg:items-center">
          <div>
            <div className="mono flex items-center gap-3 text-xs text-paper/60">
              <span className="text-acc">{String(i + 1).padStart(2, "0")}</span>
              <span>{p.kicker}</span>
            </div>
            <h3 className="display mt-4 text-[clamp(30px,3.6vw,54px)]">{p.title}</h3>
            <p className="mt-4 max-w-lg text-paper/70">{p.summary}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.stack.slice(0, 6).map((s) => (
                <span key={s} className="mono rounded-full border border-white/12 px-3 py-1 text-xs text-paper/75">{s}</span>
              ))}
            </div>
            <div className="mt-7 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
              {p.facts.map((f) => (
                <div key={f.k}>
                  <div className="display text-lg leading-tight sm:text-xl">{f.v}</div>
                  <div className="text-xs text-paper/50">{f.k}</div>
                </div>
              ))}
            </div>
            <Link href={`/work/${p.slug}/`} data-cursor="Open" className="mt-8 inline-flex items-center gap-3 rounded-full bg-paper px-6 py-3.5 font-semibold text-ink transition hover:bg-acc">
              Read the case study <span aria-hidden>→</span>
            </Link>
          </div>
          <Link href={`/work/${p.slug}/`} data-cursor="View" className="block transition duration-500 hover:-translate-y-1" tabIndex={-1} aria-hidden>
            <Cover p={p} />
          </Link>
        </div>
        <motion.div className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: dim }} />
      </motion.article>
    </div>
  );
}

export default function WorkStack() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative">
      {projects.map((p, i) => (
        <Card key={p.slug} p={p} i={i} n={projects.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}
