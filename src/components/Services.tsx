import { services } from "@/data/site";
import { Reveal, Words } from "./Reveal";

const Icon = ({ k }: { k: string }) => {
  const c = "h-12 w-12 text-acc";
  switch (k) {
    case "web3": return <svg viewBox="0 0 48 48" className={c} fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M10 14h24l4 4H14z M10 22h24l4 4H14z M10 30h24l4 4H14z" /></svg>;
    case "trade": return <svg viewBox="0 0 48 48" className={c} fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 10v28M24 6v32M36 14v20" /><rect x="8" y="16" width="8" height="12" fill="currentColor" /><rect x="20" y="12" width="8" height="16" /><rect x="32" y="20" width="8" height="8" fill="currentColor" /></svg>;
    case "saas": return <svg viewBox="0 0 48 48" className={c} fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="6" y="8" width="36" height="28" rx="4" /><path d="M6 16h36M16 42h16M24 36v6" /></svg>;
    case "ai": return <svg viewBox="0 0 48 48" className={c} fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M24 6l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" /></svg>;
    case "pay": return <svg viewBox="0 0 48 48" className={c} fill="none" stroke="currentColor" strokeWidth="2.5"><rect x="6" y="12" width="36" height="24" rx="4" /><path d="M6 20h36M12 30h8" /></svg>;
    default: return <svg viewBox="0 0 48 48" className={c} fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="24" cy="24" r="16" /><path d="M8 24h32M24 8c6 6 6 26 0 32M24 8c-6 6-6 26 0 32" /></svg>;
  }
};

export default function Services() {
  return (
    <section className="px-5 py-24 sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="mono text-xs text-acc">What I do</div>
        <Words text="Six things I'm hired for" className="display mt-3 max-w-4xl text-[clamp(40px,6vw,96px)]" />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {services.map((s, i) => (
            <Reveal
              key={s.t}
              delay={i * 0.05}
              className={`group relative overflow-hidden rounded-3xl border border-white/10 bg-ink-2 p-8 transition hover:border-acc/60 ${["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4", "lg:col-span-3", "lg:col-span-3"][i]}`}
            >
              <div className="absolute -bottom-20 -right-20 h-48 w-48 rounded-full bg-acc/0 blur-3xl transition duration-700 group-hover:bg-acc/30" />
              <Icon k={s.k} />
              <h3 className="display mt-10 text-3xl">{s.t}</h3>
              <p className="mt-3 max-w-md text-paper/65">{s.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
