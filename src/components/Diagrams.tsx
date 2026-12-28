import ChartArt from "./ChartArt";

const Box = ({ t, d, hot = false }: { t: string; d: string; hot?: boolean }) => (
  <div className={`rounded-2xl border p-5 ${hot ? "border-acc bg-acc text-ink" : "border-white/12 bg-ink-3"}`}>
    <div className="display text-xl">{t}</div>
    <p className={`mt-1 text-sm ${hot ? "text-ink/80" : "text-paper/60"}`}>{d}</p>
  </div>
);
const Arrow = ({ t }: { t: string }) => (
  <div className="flex items-center gap-3 pl-6">
    <span className="h-8 w-px bg-white/30" />
    <span className="mono text-xs text-paper/60">{t}</span>
  </div>
);

export function BotDiagram() {
  return (
    <div className="grid gap-2 rounded-3xl border border-white/10 bg-ink-2 p-6">
      <Box t="Platform" d="Runs strategies live and decides when to trade. Holds no exchange keys." />
      <Arrow t="signed, single-use order intent" />
      <Box hot t="Execution bot" d="The only service with Binance keys. Verifies every buy before acting." />
      <Arrow t="market order" />
      <Box t="Binance Spot" d="Multi-pair bots, watched from a monitoring dashboard." />
      <div className="mt-3 rounded-2xl border border-dashed border-white/20 p-4 text-sm text-paper/60">
        TradingView alerts can only send exits, so positions can be closed even if the platform is down.
      </div>
    </div>
  );
}

export function HrmDiagram() {
  const L = [
    ["Company", "Admins see everything"],
    ["Department", "A head sees only their department"],
    ["Team", "A lead sees their team"],
    ["Self", "An employee sees their own record"],
  ];
  const nest = (i: number): React.ReactNode =>
    i >= L.length ? null : (
      <div className={`mt-3 rounded-2xl border p-4 ${i === L.length - 1 ? "border-acc bg-acc text-ink" : i % 2 ? "border-white/15 bg-ink-3" : "border-white/15 bg-ink-2"}`}>
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <b className="display text-lg">{L[i][0]}</b>
          <span className={`text-sm ${i === L.length - 1 ? "text-ink/75" : "text-paper/55"}`}>{L[i][1]}</span>
        </div>
        {nest(i + 1)}
      </div>
    );
  return (
    <div className="rounded-3xl border border-white/10 bg-ink p-5 sm:p-6">
      <div className="mono text-xs text-paper/50">Data scope per role</div>
      {nest(0)}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/15 p-4 text-sm">
        <span>Audit log</span>
        <span className="text-acc">append-only, enforced by a database trigger</span>
      </div>
    </div>
  );
}

export function CrmDiagram() {
  return (
    <div className="grid gap-4 rounded-3xl bg-paper p-5 text-ink sm:grid-cols-[1.1fr_1fr] sm:p-6">
      <div className="rounded-2xl bg-white p-5 shadow-sm">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="display text-2xl">Invoice</div>
            <div className="text-sm text-black/50">Book publishing package</div>
          </div>
          <span className="rounded-full bg-[#0f9d58] px-3 py-1 text-xs font-bold text-white">Paid</span>
        </div>
        {["Editing and proofreading", "Cover design", "Discount and tax"].map((r) => (
          <div key={r} className="flex justify-between border-b border-black/10 py-2.5 text-sm">
            <span>{r}</span>
            <span className="text-black/40">line item</span>
          </div>
        ))}
        <div className="display flex justify-between pt-3 text-xl">
          <span>Customer pays</span>
          <span>live total</span>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        {[
          ["1", "Agent builds the invoice"],
          ["2", "Client gets a private payment link"],
          ["3", "Card entered on Stripe's secure form"],
          ["4", "Webhook marks the invoice paid"],
        ].map(([n, t]) => (
          <div key={n} className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-sm">
            <span className="display flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-ink text-paper">{n}</span>
            <span className="text-sm font-medium">{t}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function SplitDiagram() {
  return (
    <div className="grid gap-3 rounded-3xl border border-white/10 bg-ink-2 p-6">
      {["15m", "5m", "1h"].map((tf) => (
        <div key={tf} className="grid grid-cols-[3rem_1fr] items-center gap-3">
          <span className="mono text-sm text-paper/60">{tf}</span>
          <div className="flex h-10 overflow-hidden rounded-lg text-xs font-medium">
            <div className="flex flex-[7] items-center bg-ink-3 px-3 text-paper/70">in-sample: tune parameters</div>
            <div className="flex flex-[3] items-center bg-acc px-3 text-ink">out-of-sample test</div>
          </div>
        </div>
      ))}
      <p className="mt-2 text-sm text-paper/55">Each strategy is tuned on one stretch of history and judged on data it has never seen.</p>
    </div>
  );
}

export function ChartPanel() {
  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0d1117]">
      <div className="mono flex items-center gap-3 border-b border-white/10 px-4 py-2 text-xs text-paper/60">
        <b className="text-paper">BTCUSDT</b><span>1h</span><span className="text-ok">MA 10</span><span className="ml-auto">Illustration</span>
      </div>
      <div className="h-72 sm:h-96"><ChartArt /></div>
    </div>
  );
}

export function DiagramFor({ kind }: { kind?: string }) {
  if (kind === "bot") return <BotDiagram />;
  if (kind === "hrm") return <HrmDiagram />;
  if (kind === "crm") return <CrmDiagram />;
  if (kind === "split") return <SplitDiagram />;
  if (kind === "chart") return <ChartPanel />;
  return null;
}
