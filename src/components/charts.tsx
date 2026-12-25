import type { Phase, Share } from "@/lib/details";
import { Reveal } from "@/components/motion";

// Chart colours. Categorical slots in a fixed, colour-blind-checked order (never cycled);
// a label inside a fill is white, except near-black on yellow.
const SLOTS = ["#257de0", "#f47230", "#00b894", "#f2a600", "#ee7fac", "#6a4ce2"];
const INK_ON = ["#ffffff", "#ffffff", "#ffffff", "#0b0b0b", "#ffffff", "#ffffff"];
const BAR = "#2563eb"; // single-series bars use the brand blue

/** Hover/focus tooltip above a mark. The value leads, the label follows. */
function Tip({ value, label, at = 0.5 }: { value: string; label: string; at?: number }) {
  // `at` is where the mark's centre sits across the chart (0 to 1); near an edge the tip lines up with
  // that edge instead of centring, so it never sticks out of the chart or past the screen on phones.
  const place = at > 0.65 ? "right-0" : at < 0.35 ? "left-0" : "left-1/2 -translate-x-1/2";
  return (
    <span className={`pointer-events-none absolute bottom-full ${place} z-10 mb-2 whitespace-nowrap rounded-lg bg-navy px-3 py-2 text-xs text-white opacity-0 shadow-lg transition group-hover/mark:opacity-100 group-focus-visible/mark:opacity-100`}>
      <span className="block font-semibold">{value}</span>
      <span className="block text-white/70">{label}</span>
    </span>
  );
}

/** Every value in a chart, as a plain table, for screen readers and anyone who prefers numbers. */
function TableView({ head, rows }: { head: string[]; rows: (string | number)[][] }) {
  return (
    <details className="mt-6 text-sm">
      <summary className="cursor-pointer font-medium text-blue">View as table</summary>
      <div className="relative mt-3 overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-border text-muted">
              {head.map((h) => (
                <th key={h} className="py-2 pr-4 font-medium">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i} className="border-b border-border/60 text-navy">
                {r.map((c, j) => (
                  <td key={j} className="py-2 pr-4">{c}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

const weeks = (n: number) => `${n} ${n === 1 ? "week" : "weeks"}`;

/** Gantt-style chart: when each project phase runs, in weeks. */
export function TimelineChart({ phases }: { phases: Phase[] }) {
  const max = Math.max(...phases.map((p) => p.end));
  const step = max > 12 ? 4 : 2;
  const ticks = Array.from({ length: Math.floor(max / step) + 1 }, (_, i) => i * step);
  const pct = (w: number) => `${(w / max) * 100}%`;
  return (
    <Reveal>
      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-[10rem_1fr]">
        {/* Gridlines + week axis */}
        <div className="hidden sm:block" />
        <div className="relative h-6 text-xs text-muted">
          {ticks.map((t) => (
            <span key={t} className="absolute -translate-x-1/2 tabular-nums" style={{ left: pct(t) }}>
              {t === 0 ? "Week 0" : t}
            </span>
          ))}
        </div>
        {phases.map((p, i) => (
          <div key={p.phase} className="contents">
            <div className="flex items-center pt-3 text-sm font-medium text-navy sm:h-11 sm:pt-0">{p.phase}</div>
            <div className="relative h-8 sm:h-11">
              {ticks.map((t) => (
                <span key={t} className="absolute inset-y-0 w-px bg-border" style={{ left: pct(t) }} aria-hidden="true" />
              ))}
              <span
                tabIndex={0}
                aria-label={`${p.phase}: week ${p.start} to ${p.end}`}
                className="group/mark absolute top-1/2 h-5 -translate-y-1/2 outline-none"
                style={{ left: pct(p.start), width: pct(p.end - p.start) }}
              >
                <span className="grow-x block h-full rounded-[4px] transition group-hover/mark:brightness-110 group-focus-visible/mark:ring-2 group-focus-visible/mark:ring-navy" style={{ background: BAR, "--i": i } as React.CSSProperties} />
                <Tip value={weeks(p.end - p.start)} label={`${p.phase} · week ${p.start}–${p.end}`} at={(p.start + p.end) / 2 / max} />
              </span>
            </div>
          </div>
        ))}
      </div>
      <TableView head={["Phase", "Starts (week)", "Ends (week)", "Duration"]} rows={phases.map((p) => [p.phase, p.start, p.end, weeks(p.end - p.start)])} />
    </Reveal>
  );
}

/** One whole (100%) split into parts: a tall segmented bar with a legend. */
export function EffortBar({ shares }: { shares: Share[] }) {
  return (
    <Reveal>
      <div className="grow-x flex h-16 gap-[2px] overflow-hidden rounded-[4px]" role="img" aria-label={shares.map((s) => `${s.label} ${s.value}%`).join(", ")}>
        {shares.map((s, i) => (
          <span
            key={s.label}
            tabIndex={0}
            className="group/mark relative flex items-center justify-center text-sm font-semibold outline-none transition hover:brightness-110 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-navy"
            style={{ flexBasis: `${s.value}%`, background: SLOTS[i], color: INK_ON[i] }}
          >
            {/* narrow segments only get a label on wider screens; the legend always lists every value */}
            <span className={s.value >= 20 ? "" : s.value >= 10 ? "hidden sm:inline" : "hidden"}>{s.value}%</span>
          </span>
        ))}
      </div>
      <ul className="mt-5 grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
        {shares.map((s, i) => (
          <li key={s.label} className="flex items-center gap-2 text-navy">
            <span className="h-3 w-3 shrink-0 rounded-[3px]" style={{ background: SLOTS[i] }} aria-hidden="true" />
            {s.label}
            <span className="ml-auto font-semibold tabular-nums">{s.value}%</span>
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

/** Floating bars from a minimum to a maximum number of weeks, one per item. */
export function RangeChart({ items }: { items: { title: string; weeks: [number, number] }[] }) {
  const max = Math.ceil(Math.max(...items.map((i) => i.weeks[1])) / 4) * 4;
  const ticks = Array.from({ length: max / 4 + 1 }, (_, i) => i * 4);
  const pct = (w: number) => `${(w / max) * 100}%`;
  return (
    <Reveal>
      <div className="grid grid-cols-1 gap-x-4 sm:grid-cols-[11rem_1fr]">
        <div className="hidden sm:block" />
        <div className="relative mr-20 h-6 text-xs text-muted">
          {ticks.map((t) => (
            <span key={t} className="absolute -translate-x-1/2 tabular-nums" style={{ left: pct(t) }}>
              {t}
            </span>
          ))}
        </div>
        {items.map((it, i) => (
          <div key={it.title} className="contents">
            <div className="flex items-center pt-3 text-sm font-medium text-navy sm:h-12 sm:pt-0">{it.title}</div>
            <div className="relative mr-20 h-8 sm:h-12">
              {ticks.map((t) => (
                <span key={t} className="absolute inset-y-0 w-px bg-border" style={{ left: pct(t) }} aria-hidden="true" />
              ))}
              <span
                tabIndex={0}
                aria-label={`${it.title}: ${it.weeks[0]} to ${it.weeks[1]} weeks`}
                className="group/mark absolute top-1/2 h-5 -translate-y-1/2 outline-none"
                style={{ left: pct(it.weeks[0]), width: pct(it.weeks[1] - it.weeks[0]) }}
              >
                <span className="grow-x block h-full rounded-[4px] transition group-hover/mark:brightness-110 group-focus-visible/mark:ring-2 group-focus-visible/mark:ring-navy" style={{ background: BAR, "--i": i } as React.CSSProperties} />
                <span className="absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap text-xs font-semibold tabular-nums text-navy">
                  {it.weeks[0]}–{it.weeks[1]} wks
                </span>
                <Tip value={`${it.weeks[0]}–${it.weeks[1]} weeks`} label={it.title} at={(it.weeks[0] + it.weeks[1]) / 2 / max} />
              </span>
            </div>
          </div>
        ))}
        <div />
        <p className="mr-20 mt-2 text-center text-xs text-muted">Weeks to launch</p>
      </div>
      <TableView head={["Solution", "Fastest (weeks)", "Longest (weeks)"]} rows={items.map((it) => [it.title, it.weeks[0], it.weeks[1]])} />
    </Reveal>
  );
}
