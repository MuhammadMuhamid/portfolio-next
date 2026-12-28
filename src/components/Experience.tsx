"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { jobs } from "@/data/site";
import { Reveal, Words } from "./Reveal";

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });
  return (
    <section id="experience" className="bg-paper px-5 py-24 text-ink sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
          <div>
            <div className="mono text-xs text-acc">Experience</div>
            <Words text="Six years, from pixels to production systems" className="display mt-3 text-[clamp(40px,5.5vw,88px)]" />
          </div>
          <p className="max-w-md text-ink/60 lg:justify-self-end">I started turning designs into React sites for crypto launches. Today I build the whole system: data, APIs, security and the interface.</p>
        </div>
        <div ref={ref} className="relative mt-16">
          <div className="absolute bottom-0 left-[7px] top-0 w-0.5 bg-ink/10 md:left-[calc(12rem+7px)]" />
          <motion.div className="absolute left-[7px] top-0 w-0.5 origin-top bg-acc md:left-[calc(12rem+7px)]" style={{ scaleY: h, height: "100%" }} />
          {jobs.map((j) => (
            <Reveal key={j.org + j.from} className="relative grid gap-3 pb-14 pl-10 md:grid-cols-[12rem_1fr] md:gap-12 md:pl-0">
              <div className="display text-5xl md:pt-1 md:text-6xl">
                {j.from}
                <div className="mono mt-2 text-xs font-normal tracking-normal text-ink/50">{j.from === j.to ? j.from : `${j.from} – ${j.to}`}</div>
              </div>
              <span className="absolute left-0 top-3 h-4 w-4 rounded-full border-[3px] border-acc bg-paper md:left-48" />
              <div className="md:pl-12">
                <h3 className="display text-3xl">{j.title}</h3>
                <div className="mt-1 font-medium text-acc">{j.org} <span className="text-ink/45">· {j.where}</span></div>
                <ul className="mt-4 space-y-2 text-ink/75">
                  {j.pts.map((p) => (
                    <li key={p} className="flex gap-3"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />{p}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
