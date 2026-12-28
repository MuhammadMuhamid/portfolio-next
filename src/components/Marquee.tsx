import { stack } from "@/data/site";

export default function Marquee() {
  const row = (rev = false) => (
    <div className="flex overflow-hidden">
      <div className={`flex shrink-0 gap-10 pr-10 ${rev ? "marquee-rev" : "marquee"}`}>
        {[...stack, ...stack].map((s, i) => (
          <span key={i} className="display flex shrink-0 items-center gap-10 text-[clamp(28px,4vw,56px)] text-paper/85">
            {s}
            <span className="text-acc">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
  return (
    <section aria-label="Technologies I use" className="-rotate-1 border-y border-white/10 bg-ink-2 py-6">
      {row()}
      <div className="mt-3 opacity-40">{row(true)}</div>
    </section>
  );
}
