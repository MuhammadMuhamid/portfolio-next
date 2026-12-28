import type { ReactNode } from "react";

export default function BrowserFrame({ url, children, className = "", light = false }: { url?: string; children: ReactNode; className?: string; light?: boolean }) {
  return (
    <div className={`overflow-hidden rounded-xl border ${light ? "border-black/10 bg-white" : "border-white/10 bg-ink-2"} shadow-[0_40px_80px_-30px_rgb(0_0_0/0.8)] ${className}`}>
      <div className={`flex h-8 items-center gap-1.5 border-b px-3 ${light ? "border-black/10 bg-[#f3f3f3]" : "border-white/10 bg-ink-3"}`}>
        <i className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <i className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        {url && (
          <span className={`mono ml-3 truncate rounded-md px-2 py-0.5 text-[11px] ${light ? "bg-white text-black/50" : "bg-ink text-paper/50"}`}>{url}</span>
        )}
      </div>
      {children}
    </div>
  );
}
