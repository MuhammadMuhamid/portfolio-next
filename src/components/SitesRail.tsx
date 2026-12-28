"use client";
import Image from "next/image";
import { useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { sites } from "@/data/site";
import BrowserFrame from "./BrowserFrame";
import Lightbox from "./Lightbox";

// Desktop: the section pins and the row of sites slides sideways as you scroll.
// Touch / small screens: a native swipeable row.
export default function SitesRail() {
  const wrap = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [pin, setPin] = useState(false);
  const [lb, setLb] = useState<number | null>(null);

  useLayoutEffect(() => {
    const m = () => {
      const wide = window.matchMedia("(min-width: 900px) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setPin(wide);
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    };
    m();
    window.addEventListener("resize", m);
    return () => window.removeEventListener("resize", m);
  }, []);

  const { scrollYProgress } = useScroll({ target: wrap, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);

  const items = sites.map((s) => ({ src: s.long, alt: `${s.name}, full page` }));

  return (
    <section id="sites" ref={wrap} className="relative" style={{ height: pin ? `calc(100vh + ${dist}px)` : "auto" }}>
      <div className={pin ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-20"}>
        <div className="mx-auto mb-10 flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-6 px-5 sm:px-8">
          <div>
            <div className="mono text-xs text-acc">Websites & landing pages</div>
            <h2 className="display mt-3 text-[clamp(40px,6vw,96px)]">
              Sites I&apos;ve <span className="serif text-acc-2">shipped</span>
            </h2>
          </div>
          <p className="max-w-sm text-paper/60">Real screenshots of client and product sites. Hover a site to scroll through it, click to see the whole page.</p>
        </div>
        <motion.div
          ref={track}
          style={pin ? { x } : undefined}
          className={`flex gap-6 px-5 sm:px-8 ${pin ? "w-max" : "snap-x snap-mandatory scroll-px-5 overflow-x-auto pb-6"}`}
        >
          {sites.map((s, i) => (
            <figure key={s.name} className="w-[82vw] shrink-0 snap-start sm:w-[520px] lg:w-[600px]">
              <button type="button" onClick={() => setLb(i)} className="block w-full text-left" data-cursor="Expand" aria-label={`Open full screenshot of ${s.name}`}>
                <BrowserFrame url={s.name.toLowerCase().replace(/[^a-z0-9]+/g, "") + ".com"}>
                  <div className="pan relative aspect-[16/10] overflow-hidden" style={{ ["--pan" as string]: "-65.4%" }}>
                    <Image src={s.long} alt={`${s.name} website`} width={1440} height={2600} className="absolute left-0 top-0 h-auto w-full" />
                  </div>
                </BrowserFrame>
              </button>
              <figcaption className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <div className="display text-2xl">{s.name}</div>
                  <div className="text-sm text-paper/60">{s.type}{s.at ? ` · at ${s.at}` : ""}</div>
                </div>
                <div className="text-right">
                  <div className="mono text-xs text-acc">{s.year}</div>
                  <div className="mono mt-1 text-[11px] text-paper/50">{s.stack}</div>
                </div>
              </figcaption>
            </figure>
          ))}
        </motion.div>
      </div>
      <Lightbox items={items} index={lb} onClose={() => setLb(null)} onMove={setLb} />
    </section>
  );
}
