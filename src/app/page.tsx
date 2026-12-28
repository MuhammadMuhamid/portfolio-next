import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import WorkStack from "@/components/WorkStack";
import SitesRail from "@/components/SitesRail";
import Graphics from "@/components/Graphics";
import Services from "@/components/Services";
import Experience from "@/components/Experience";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { Words } from "@/components/Reveal";

export default function Home() {
  return (
    <main>
      <Hero />
      <Marquee />
      <section id="work" className="px-5 pt-28 sm:px-8">
        <div className="mx-auto max-w-[1400px]">
          <div className="mb-14 grid gap-6 lg:grid-cols-2 lg:items-end">
            <div>
              <div className="mono text-xs text-acc">Selected work · 2025–2026</div>
              <Words text="Products I designed, built and shipped" className="display mt-3 text-[clamp(40px,6vw,96px)]" />
            </div>
            <p className="max-w-md text-paper/60 lg:justify-self-end">
              Seven systems, from Solana wallet forensics to HR software. Each one has a case study with screens, architecture and what I built.
            </p>
          </div>
          <WorkStack />
        </div>
      </section>
      <SitesRail />
      <Graphics />
      <Services />
      <Experience />
      <Process />
      <Contact />
      <Footer />
    </main>
  );
}
