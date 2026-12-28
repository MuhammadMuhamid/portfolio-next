"use client";
import { useEffect, useRef } from "react";

// Animated candlestick chart drawn on canvas: an illustration of the trading platform,
// with support/resistance, a moving average and backtest entry/exit markers.
function series(n: number, seed = 11) {
  let s = seed;
  const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  const out: { o: number; h: number; l: number; c: number }[] = [];
  let p = 100;
  for (let i = 0; i < n; i++) {
    const drift = i > n * 0.45 && i < n * 0.72 ? 0.9 : i > n * 0.78 ? -0.6 : 0.05;
    const o = p;
    const c = o + (r() - 0.5) * 3.2 + drift;
    out.push({ o, c, h: Math.max(o, c) + r() * 1.6, l: Math.min(o, c) - r() * 1.6 });
    p = c;
  }
  return out;
}

export default function ChartArt({ className = "", label = true }: { className?: string; label?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const data = series(90);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let shown = still ? data.length : 12;
    let raf = 0;
    let last = 0;
    const draw = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const W = cv.clientWidth, H = cv.clientHeight;
      if (cv.width !== W * dpr) { cv.width = W * dpr; cv.height = H * dpr; }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const axis = 80, pad = 14;
      const d = data.slice(0, shown);
      const view = d.slice(-Math.min(d.length, Math.floor((W - axis) / 9)));
      const lo = Math.min(...data.map((c) => c.l)), hi = Math.max(...data.map((c) => c.h));
      const y = (v: number) => pad + ((hi - v) / (hi - lo)) * (H - pad * 2);
      const bw = (W - axis) / Math.max(view.length, Math.floor((W - axis) / 9));
      // grid
      ctx.strokeStyle = "rgba(255,255,255,0.06)"; ctx.lineWidth = 1;
      for (let g = 1; g < 6; g++) { const gy = (H / 6) * g; ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W - axis, gy); ctx.stroke(); }
      // levels
      const lv: [number, string][] = [[lo + (hi - lo) * 0.82, "Resistance"], [lo + (hi - lo) * 0.25, "Support"]];
      ctx.setLineDash([6, 6]); ctx.strokeStyle = "rgba(244,241,234,0.35)";
      ctx.font = "500 11px ui-monospace, monospace"; ctx.fillStyle = "rgba(244,241,234,0.6)";
      for (const [v, t] of lv) { ctx.beginPath(); ctx.moveTo(0, y(v)); ctx.lineTo(W - axis, y(v)); ctx.stroke(); if (label) ctx.fillText(t, W - axis + 6, y(v) + 4); }
      ctx.setLineDash([]);
      // candles
      view.forEach((c, i) => {
        const x = i * bw + bw / 2, up = c.c >= c.o;
        ctx.strokeStyle = ctx.fillStyle = up ? "#3ddc84" : "#ff5a1f";
        ctx.beginPath(); ctx.moveTo(x, y(c.h)); ctx.lineTo(x, y(c.l)); ctx.stroke();
        const top = y(Math.max(c.o, c.c)), hgt = Math.max(1.5, Math.abs(y(c.o) - y(c.c)));
        ctx.fillRect(x - bw * 0.32, top, bw * 0.64, hgt);
      });
      // moving average
      ctx.strokeStyle = "rgba(244,241,234,0.8)"; ctx.lineWidth = 1.5; ctx.beginPath();
      view.forEach((_, i) => {
        const a = view.slice(Math.max(0, i - 9), i + 1); const m = a.reduce((s, q) => s + q.c, 0) / a.length;
        const x = i * bw + bw / 2; if (i) ctx.lineTo(x, y(m)); else ctx.moveTo(x, y(m));
      });
      ctx.stroke();
      // trades
      if (label) {
        const start = data.length - view.length;
        for (const [idx, t, buy] of [[Math.floor(data.length * 0.47), "Entry", true], [Math.floor(data.length * 0.74), "Exit", false]] as const) {
          const i = idx - start; if (i < 0 || i >= view.length) continue;
          const c = view[i]; const x = i * bw + bw / 2; const yy = buy ? y(c.l) + 8 : y(c.h) - 8;
          ctx.fillStyle = "#f4f1ea"; ctx.beginPath();
          if (buy) { ctx.moveTo(x, yy); ctx.lineTo(x - 6, yy + 10); ctx.lineTo(x + 6, yy + 10); } else { ctx.moveTo(x, yy); ctx.lineTo(x - 6, yy - 10); ctx.lineTo(x + 6, yy - 10); }
          ctx.fill(); ctx.font = "600 12px ui-sans-serif, system-ui"; ctx.fillText(t, x + 9, buy ? yy + 22 : yy - 14);
        }
      }
      // last price tag
      const lc = view[view.length - 1];
      if (lc) { ctx.fillStyle = "#ff5a1f"; ctx.fillRect(W - axis + 2, y(lc.c) - 9, axis - 4, 18); ctx.fillStyle = "#0b0b0c"; ctx.font = "600 11px ui-monospace, monospace"; ctx.fillText(lc.c.toFixed(2), W - axis + 8, y(lc.c) + 4); }
    };
    const loop = (t: number) => {
      if (t - last > 90 && shown < data.length) { shown++; last = t; draw(); }
      raf = requestAnimationFrame(loop);
    };
    draw();
    if (!still) raf = requestAnimationFrame(loop);
    const ro = new ResizeObserver(draw);
    ro.observe(cv);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); };
  }, [label]);
  return <canvas ref={ref} style={{ width: "100%", height: "100%" }} className={`block ${className}`} role="img" aria-label="Illustration: candlestick chart with support, resistance, moving average and a backtest entry and exit" />;
}
