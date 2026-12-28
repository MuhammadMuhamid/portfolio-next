"use client";
import Image from "next/image";
import { useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export type LbItem = { src: string; alt: string };

export default function Lightbox({ items, index, onClose, onMove }: { items: LbItem[]; index: number | null; onClose: () => void; onMove: (i: number) => void }) {
  const go = useCallback((d: number) => index !== null && onMove((index + d + items.length) % items.length), [index, items.length, onMove]);
  useEffect(() => {
    if (index === null) return;
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", k);
    document.documentElement.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", k);
      document.documentElement.style.overflow = "";
    };
  }, [index, go, onClose]);

  return (
    <AnimatePresence>
      {index !== null && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={items[index].alt}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-ink/95 p-4 backdrop-blur"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            key={index}
            className="relative max-h-[86vh] max-w-[min(1200px,92vw)] overflow-auto rounded-xl"
            initial={{ scale: 0.94, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.35 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Image src={items[index].src} alt={items[index].alt} width={1440} height={2600} className="h-auto w-full" />
          </motion.div>
          <div className="mono absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 text-sm" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => go(-1)} className="h-11 w-11 rounded-full bg-white/10 hover:bg-acc hover:text-ink" aria-label="Previous">←</button>
            <span className="text-paper/70">{index + 1} / {items.length}</span>
            <button type="button" onClick={() => go(1)} className="h-11 w-11 rounded-full bg-white/10 hover:bg-acc hover:text-ink" aria-label="Next">→</button>
          </div>
          <button type="button" onClick={onClose} className="absolute right-5 top-5 h-11 w-11 rounded-full bg-white/10 text-xl hover:bg-acc hover:text-ink" aria-label="Close">×</button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
