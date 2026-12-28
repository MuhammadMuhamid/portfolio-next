import { process, alsoBuilt } from "@/data/site";
import { Reveal, Words } from "./Reveal";

export default function Process() {
  return (
    <section className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="mono text-xs text-acc">How I work</div>
        <Words text="From first call to handover" className="display mt-3 text-[clamp(40px,6vw,96px)]" />
        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {process.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.08} className="rounded-3xl border border-white/10 p-8">
              <div className="display text-7xl text-acc/90">{i + 1}</div>
              <h3 className="display mt-8 text-2xl">{s.t}</h3>
              <p className="mt-3 text-paper/65">{s.d}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-24 grid gap-10 border-t border-white/10 pt-12 lg:grid-cols-[1fr_2fr]">
          <h3 className="display text-4xl">Also built</h3>
          <ul className="grid gap-x-10 sm:grid-cols-2">
            {alsoBuilt.map((a) => (
              <li key={a} className="border-b border-white/10 py-4 text-paper/75">{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
