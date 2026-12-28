"use client";
import Image from "next/image";
import { useState } from "react";
import { graphics } from "@/data/site";
import Lightbox from "./Lightbox";
import { Reveal } from "./Reveal";

export default function Graphics() {
  const [lb, setLb] = useState<number | null>(null);
  return (
    <section id="graphics" className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <div className="mono text-xs text-acc">Graphics & content systems</div>
            <h2 className="display mt-3 text-[clamp(40px,6vw,96px)]">
              Designed, <span className="serif text-acc-2">then</span> built
            </h2>
          </div>
          <p className="max-w-lg text-paper/60 lg:justify-self-end">
            For Prestige Publishing House I built a social media system: a brand kit, 40+ post and carousel designs, a content calendar and publishing tools. A few of the designs:
          </p>
        </div>
        <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
          {graphics.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 0.06} className="mb-4 break-inside-avoid">
              <button type="button" onClick={() => setLb(i)} data-cursor="View" className="group block w-full overflow-hidden rounded-2xl" aria-label={`Open ${g.alt}`}>
                <Image src={g.src} alt={g.alt} width={1080} height={g.tall ? 1920 : 1350} className="h-auto w-full transition duration-700 group-hover:scale-105" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      <Lightbox items={graphics} index={lb} onClose={() => setLb(null)} onMove={setLb} />
    </section>
  );
}
