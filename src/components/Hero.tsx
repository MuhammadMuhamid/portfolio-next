"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence, type MotionValue } from "motion/react";
import { person, rotating, stats } from "@/data/site";
import BrowserFrame from "./BrowserFrame";
import ChartArt from "./ChartArt";
import Counter from "./Counter";
import Magnetic from "./Magnetic";

function Layer({ mx, my, depth, className, children, delay }: { mx: MotionValue<number>; my: MotionValue<number>; depth: number; className: string; children: React.ReactNode; delay: number }) {
  const x = useTransform(mx, (v) => v * depth);
  const y = useTransform(my, (v) => v * depth);
  return (
    <motion.div
      className={`absolute ${className}`}
      style={{ x, y }}
      initial={{ opacity: 0, y: 80, rotate: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.1, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Hero() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % rotating.length), 2200);
    return () => clearInterval(t);
  }, []);
  const mx = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });
  const my = useSpring(useMotionValue(0), { stiffness: 60, damping: 20 });

  return (
    <section
      className="relative overflow-hidden px-5 pb-10 pt-32 sm:px-8 lg:pt-40"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        mx.set((e.clientX / window.innerWidth - 0.5) * 40);
        my.set((e.clientY / window.innerHeight - 0.5) * 40);
      }}
    >
      <div className="grid-bg pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-acc/25 blur-[140px]" />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-12 lg:grid-cols-[1.05fr_1fr]">
        <div>
          <motion.div
            className="mono mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-paper/75"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-ok" /> {person.role} · {person.location} · Remote worldwide
          </motion.div>

          <h1 className="display text-[clamp(56px,10.5vw,156px)]">
            {["Muhammad", "Muhamid"].map((w, k) => (
              <span key={w} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  className={`block ${k ? "text-acc" : ""}`}
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.1 + k * 0.12, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {w}
                </motion.span>
              </span>
            ))}
          </h1>

          <div className="mt-6 text-[clamp(22px,2.6vw,36px)] leading-tight">
            I build{" "}
            <span className="relative inline-flex h-[1.2em] min-w-[10ch] overflow-hidden align-bottom">
              <AnimatePresence mode="popLayout">
                <motion.span
                  key={i}
                  className="serif inline-block text-acc-2"
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  {rotating[i]}
                </motion.span>
              </AnimatePresence>
            </span>
          </div>

          <motion.p className="mt-6 max-w-xl text-lg text-paper/70" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}>
            {person.intro}
          </motion.p>

          <motion.div className="mt-9 flex flex-wrap items-center gap-3" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75 }}>
            <Magnetic>
              <Link href="#work" data-cursor="Scroll" className="inline-flex items-center gap-3 rounded-full bg-acc px-7 py-4 font-semibold text-ink transition hover:bg-paper">
                See my work <span aria-hidden>↓</span>
              </Link>
            </Magnetic>
            <Link href="#contact" className="rounded-full border border-white/20 px-7 py-4 font-semibold transition hover:border-paper hover:bg-paper hover:text-ink">
              Hire me
            </Link>
            <a href={person.github} className="mono px-3 py-4 text-sm text-paper/70 underline-offset-4 hover:text-paper hover:underline">GitHub ↗</a>
            <a href={person.linkedin} className="mono px-3 py-4 text-sm text-paper/70 underline-offset-4 hover:text-paper hover:underline">LinkedIn ↗</a>
          </motion.div>
        </div>

        {/* collage of real work */}
        <div className="relative h-[420px] sm:h-[540px]" aria-label="Screens from my work">
          <Layer mx={mx} my={my} depth={-0.5} delay={0.3} className="right-0 top-0 w-[78%] rotate-[3deg]">
            <BrowserFrame url="thelog.fun">
              <Image src="/work/log-home.webp" alt="$LOG, Solana wallet forensics" width={1280} height={900} priority className="aspect-[16/10] w-full object-cover object-top" />
            </BrowserFrame>
          </Layer>
          <Layer mx={mx} my={my} depth={0.6} delay={0.45} className="left-0 top-[34%] w-[64%] -rotate-[4deg]">
            <BrowserFrame url="sentinel-ai">
              <Image src="/work/sentinel.webp" alt="Sentinel AI crypto product" width={1440} height={900} priority className="aspect-[16/10] w-full object-cover object-top" />
            </BrowserFrame>
          </Layer>
          <Layer mx={mx} my={my} depth={1.1} delay={0.6} className="bottom-0 right-[4%] w-[58%] rotate-[2deg]">
            <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0d1117] shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
              <div className="mono flex gap-3 border-b border-white/10 px-3 py-1.5 text-[11px] text-paper/60"><b className="text-paper">BTCUSDT</b> 1h · backtest</div>
              <div className="h-40 sm:h-52"><ChartArt /></div>
            </div>
          </Layer>
          <motion.div
            className="absolute -left-2 top-4 rounded-2xl border border-white/10 bg-ink-2/90 px-4 py-3 backdrop-blur sm:left-6"
            initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 1 }}
          >
            <div className="mono text-[11px] text-paper/60">On-chain</div>
            <div className="display text-2xl">85,871</div>
            <div className="text-xs text-paper/60">wallets fingerprinted</div>
          </motion.div>
        </div>
      </div>

      <div className="relative mx-auto mt-16 grid max-w-[1400px] grid-cols-2 border-t border-white/10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-b border-white/10 py-6 pr-4 lg:border-b-0">
            <div className="display text-[clamp(40px,5vw,72px)]"><Counter to={s.value} suffix={s.suffix} /></div>
            <div className="mt-1 text-sm text-paper/60">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
