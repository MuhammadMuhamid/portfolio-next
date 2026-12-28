import Image from "next/image";
import type { Project } from "@/data/site";
import BrowserFrame from "./BrowserFrame";
import { DiagramFor } from "./Diagrams";

export default function Cover({ p, priority = false }: { p: Project; priority?: boolean }) {
  if (p.cover.src)
    return (
      <BrowserFrame url={p.slug === "the-log" ? "thelog.fun" : p.short.toLowerCase().replace(/\s+/g, "-")}>
        <Image src={p.cover.src} alt={p.cover.alt} width={1440} height={900} priority={priority} className="aspect-[16/10] w-full object-cover object-top" />
      </BrowserFrame>
    );
  return <DiagramFor kind={p.diagram} />;
}
