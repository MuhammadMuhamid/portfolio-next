"use client";
import { useState } from "react";
import { person } from "@/data/site";
import Magnetic from "./Magnetic";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  return (
    <section id="contact" className="relative overflow-hidden bg-acc px-5 pb-10 pt-24 text-ink sm:px-8">
      <div className="mx-auto max-w-[1400px]">
        <div className="mono text-xs">Open to full-time roles and contract projects</div>
        <h2 className="display mt-4 text-[clamp(56px,12vw,200px)]">
          Let&apos;s build <span className="serif">something</span> real.
        </h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="max-w-xl text-lg text-ink/80">Full-stack, Web3, trading and fintech work. Remote worldwide, or on-site in Karachi. Tell me what you&apos;re building.</p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="display break-all text-2xl sm:text-3xl">{person.email}</span>
              <button
                type="button"
                className="mono rounded-full border-2 border-ink px-4 py-2 text-sm transition hover:bg-ink hover:text-acc"
                onClick={async () => {
                  try { await navigator.clipboard.writeText(person.email); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch {}
                }}
              >
                {copied ? "Copied ✓" : "Copy"}
              </button>
            </div>
          </div>
          <Magnetic strength={0.4}>
            <a href={`mailto:${person.email}`} data-cursor="Write" className="display flex h-44 w-44 items-center justify-center rounded-full bg-ink text-center text-2xl text-paper transition hover:scale-105 sm:h-52 sm:w-52">
              Start a<br />project
            </a>
          </Magnetic>
        </div>
        <div className="mt-16 flex flex-wrap gap-x-8 gap-y-3 border-t-2 border-ink/80 pt-6 font-semibold">
          <a href={person.linkedin} className="hover:underline">LinkedIn ↗</a>
          <a href={person.github} className="hover:underline">GitHub ↗</a>
          <a href="https://thelog.fun" className="hover:underline">$LOG ↗</a>
          <span className="ml-auto text-ink/70">{person.location}</span>
        </div>
      </div>
    </section>
  );
}
