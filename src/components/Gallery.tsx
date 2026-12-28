"use client";
import Image from "next/image";
import { useState } from "react";
import type { Shot } from "@/data/site";
import BrowserFrame from "./BrowserFrame";
import Lightbox from "./Lightbox";

export default function Gallery({ shots }: { shots: Shot[] }) {
  const [lb, setLb] = useState<number | null>(null);
  if (!shots.length) return null;
  return (
    <>
      <div className="grid gap-6 md:grid-cols-2">
        {shots.map((s, i) => (
          <button key={s.src} type="button" onClick={() => setLb(i)} data-cursor="Expand" className={`block text-left ${shots.length % 2 && i === 0 ? "md:col-span-2" : ""}`} aria-label={`Open ${s.alt}`}>
            <BrowserFrame>
              <Image src={s.src} alt={s.alt} width={1440} height={1000} className="max-h-[640px] w-full object-cover object-top transition duration-700 hover:scale-[1.02]" />
            </BrowserFrame>
            <span className="mt-3 block text-sm text-paper/55">{s.alt}</span>
          </button>
        ))}
      </div>
      <Lightbox items={shots} index={lb} onClose={() => setLb(null)} onMove={setLb} />
    </>
  );
}
