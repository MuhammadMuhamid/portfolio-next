import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects } from "@/data/site";
import Cover from "@/components/Cover";
import Gallery from "@/components/Gallery";
import { DiagramFor } from "@/components/Diagrams";
import { Reveal } from "@/components/Reveal";
import Footer from "@/components/Footer";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  const title = `${p.short} · Muhammad Muhamid`;
  const img = `/og/${p.slug}.jpg`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}/` },
    openGraph: {
      title,
      description: p.summary,
      type: "article",
      url: `/work/${p.slug}/`,
      siteName: "Muhammad Muhamid",
      images: [{ url: img, width: 1200, height: 627, alt: p.title }],
    },
    twitter: { card: "summary_large_image", title, description: p.summary, images: [img] },
  };
}

export default async function Work({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];
  const showDiagram = p.diagram && p.cover.src;

  return (
    <main>
      <header className="relative overflow-hidden px-5 pb-16 pt-36 sm:px-8">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[480px] w-[480px] rounded-full opacity-30 blur-[130px]" style={{ background: p.accent }} />
        <div className="relative mx-auto max-w-[1400px]">
          <Link href="/#work" className="mono text-sm text-paper/60 hover:text-acc">← All work</Link>
          <div className="mono mt-10 text-xs text-acc">{p.kicker}</div>
          <h1 className="display mt-4 max-w-5xl text-[clamp(44px,7vw,112px)]">{p.title}</h1>
          <p className="mt-8 max-w-2xl text-xl text-paper/70">{p.summary}</p>
          <dl className="mt-12 grid gap-6 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div><dt className="mono text-xs text-paper/50">Role</dt><dd className="mt-2">{p.role}</dd></div>
            <div><dt className="mono text-xs text-paper/50">Year</dt><dd className="mt-2">{p.year}</dd></div>
            <div className="lg:col-span-2"><dt className="mono text-xs text-paper/50">Stack</dt><dd className="mt-2 flex flex-wrap gap-2">{p.stack.map((s) => <span key={s} className="mono rounded-full border border-white/12 px-3 py-1 text-xs">{s}</span>)}</dd></div>
          </dl>
          {p.links.length > 0 && (
            <div className="mt-8 flex flex-wrap gap-3">
              {p.links.map((l) => (
                <a key={l.href} href={l.href} className="rounded-full bg-acc px-6 py-3 font-semibold text-ink transition hover:bg-paper">{l.label} ↗</a>
              ))}
            </div>
          )}
        </div>
      </header>

      <section className="px-5 sm:px-8">
        <Reveal className="mx-auto max-w-[1400px]"><Cover p={p} priority /></Reveal>
        {p.note && <p className="mx-auto mt-4 max-w-[1400px] text-sm text-paper/50">{p.note}</p>}
      </section>

      <section className="px-5 py-24 sm:px-8">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-[1fr_1.4fr]">
          <Reveal>
            <div className="mono text-xs text-acc">The problem</div>
            <p className="display mt-4 text-[clamp(26px,2.6vw,40px)] leading-[1.1]">{p.problem}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mono text-xs text-acc">What I built</div>
            <ol className="mt-4">
              {p.built.map((b, k) => (
                <li key={b} className="grid grid-cols-[3rem_1fr] gap-2 border-b border-white/10 py-5 text-lg text-paper/80">
                  <span className="display text-acc">{String(k + 1).padStart(2, "0")}</span>{b}
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      <section className="bg-ink-2 px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-[1400px] gap-6 sm:grid-cols-3">
          {p.facts.map((f) => (
            <Reveal key={f.k} className="border-t-2 border-acc pt-6">
              <div className="display text-[clamp(32px,4vw,56px)]">{f.v}</div>
              <div className="mt-1 text-paper/60">{f.k}</div>
            </Reveal>
          ))}
        </div>
      </section>

      {(showDiagram || p.gallery.length > 0) && (
        <section className="px-5 py-24 sm:px-8">
          <div className="mx-auto max-w-[1400px] space-y-16">
            {showDiagram && (
              <Reveal>
                <div className="mono mb-6 text-xs text-acc">How it works</div>
                <DiagramFor kind={p.diagram} />
              </Reveal>
            )}
            {p.gallery.length > 0 && (
              <div>
                <div className="mono mb-6 text-xs text-acc">Screens</div>
                <Gallery shots={p.gallery} />
              </div>
            )}
          </div>
        </section>
      )}

      <Link href={`/work/${next.slug}/`} data-cursor="Next" className="group block border-t border-white/10 px-5 py-24 sm:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="mono text-xs text-paper/50">Next project</div>
          <div className="display mt-4 text-[clamp(44px,8vw,128px)] transition group-hover:text-acc">{next.short} →</div>
        </div>
      </Link>
      <Footer />
    </main>
  );
}
