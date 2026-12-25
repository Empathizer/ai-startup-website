import type { Step } from "@/lib/details";
import { Reveal } from "@/components/motion";

/** Numbered steps joined by a line that draws itself in. Horizontal on wide screens, vertical on phones. */
export function ProcessFlow({ steps, dark = false }: { steps: Step[]; dark?: boolean }) {
  const title = dark ? "text-white" : "text-navy";
  const body = dark ? "text-white/70" : "text-muted";
  return (
    <Reveal>
      <div className="relative" style={{ "--n": steps.length } as React.CSSProperties}>
        {/* connector: vertical on phones, horizontal on desktop (centre of first circle to centre of last) */}
        <span className="grow-y absolute bottom-6 left-6 top-6 w-0.5 bg-gradient-to-b from-blue via-blue to-orange lg:hidden" aria-hidden="true" />
        <span className="grow-x absolute left-[calc(100%/var(--n)/2)] right-[calc(100%/var(--n)/2)] top-6 hidden h-0.5 bg-gradient-to-r from-blue via-blue to-orange lg:block" aria-hidden="true" />
        <ol className="relative grid gap-10 lg:grid-cols-[repeat(var(--n),minmax(0,1fr))] lg:gap-6">
          {steps.map((s, i) => (
            <li key={s.title} className="flex gap-5 lg:flex-col lg:items-center lg:text-center">
              <span className="relative grid h-12 w-12 shrink-0 place-items-center">
                <span className="ping-ring absolute inset-0 rounded-full bg-blue/40" style={{ animationDelay: `${i * 400}ms` }} aria-hidden="true" />
                <span className={`relative grid h-12 w-12 place-items-center rounded-full bg-blue font-mono text-sm font-semibold text-white ring-4 ${dark ? "ring-navy" : "ring-background"}`}>
                  {String(i + 1).padStart(2, "0")}
                </span>
              </span>
              <div>
                <h3 className={`text-lg font-semibold ${title}`}>{s.title}</h3>
                <p className={`mt-1 text-sm leading-relaxed ${body}`}>{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Reveal>
  );
}

/** Where data comes from → the platform we build → what people get, with flowing connectors. */
export function HubDiagram({ inputs, core, outputs }: { inputs: string[]; core: string; outputs: string[] }) {
  const node = "rounded-xl border border-border bg-white px-4 py-3 text-sm font-medium text-navy shadow-sm";
  return (
    <Reveal>
      <div className="grid items-stretch gap-4 lg:grid-cols-[1fr_auto_1fr]">
        <div className="flex flex-col justify-around gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">Your systems</p>
          {inputs.map((x) => (
            <div key={x} className="flex items-center">
              <span className={`${node} flex-1`}>{x}</span>
              <span className="flow-line hidden h-0.5 w-12 lg:block" aria-hidden="true" />
            </div>
          ))}
        </div>
        <div className="flow-line-y mx-auto h-8 w-0.5 lg:hidden" aria-hidden="true" />
        <div className="hero relative grid min-h-48 place-items-center overflow-hidden rounded-3xl px-8 py-10 text-center lg:w-60">
          <span className="spin-slow absolute h-44 w-44 rounded-full border-2 border-dashed border-white/20" aria-hidden="true" />
          <span className="relative">
            <span className="block text-xs uppercase tracking-wider text-white/70">We build</span>
            <span className="mt-1 block text-xl font-semibold">{core}</span>
          </span>
        </div>
        <div className="flow-line-y mx-auto h-8 w-0.5 lg:hidden" aria-hidden="true" />
        <div className="flex flex-col justify-around gap-3">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted lg:pl-12">What you get</p>
          {outputs.map((x) => (
            <div key={x} className="flex items-center">
              <span className="flow-line hidden h-0.5 w-12 lg:block" aria-hidden="true" />
              <span className={`${node} flex-1`}>{x}</span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

type AgilePhase = { title: string; note: string };
type Agile = { title: string; phases: AgilePhase[]; delivered: AgilePhase; next: AgilePhase };

function AgileCard({ badge, p, tone = "blue" }: { badge: string; p: AgilePhase; tone?: "blue" | "orange" }) {
  return (
    <li className="card-lift flex gap-4 rounded-2xl border border-border bg-card p-5 shadow-sm">
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-mono text-sm font-semibold ${tone === "orange" ? "bg-orange text-navy" : "bg-blue text-white"}`}
        aria-hidden={badge === "→"}
      >
        {badge}
      </span>
      <div>
        <h3 className="font-semibold text-navy">{p.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-muted">{p.note}</p>
      </div>
    </li>
  );
}

/** Joins the columns: a dashed line that flows downwards on phones and sideways on desktop. */
function Connector() {
  return (
    <div className="flex items-center justify-center" aria-hidden="true">
      <span className="flow-line-y h-10 w-0.5 lg:hidden" />
      <span className="flow-line hidden h-0.5 w-12 lg:block" />
    </div>
  );
}

/** Agile methodology: phase cards either side of a slowly turning dotted cycle, then delivery or the next iteration. */
export function AgileFlow({ agile }: { agile: Agile }) {
  const { phases } = agile;
  const n = phases.length;
  const num = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <Reveal>
      <div className="grid items-center lg:grid-cols-[minmax(0,1fr)_auto_auto_auto_minmax(0,1fr)]">
        <ol className="grid gap-4">
          {phases.slice(0, 3).map((p, i) => (
            <AgileCard key={p.title} badge={num(i)} p={p} />
          ))}
        </ol>

        <Connector />

        {/* The cycle: phases sit around a dotted ring that turns slowly, to show it repeats */}
        <div className="mx-auto">
          <div className="relative mx-auto h-80 w-80">
            {/* clipped to a circle: a turning square's corners would otherwise poke out and widen the page on phones */}
            <div className="absolute inset-0 overflow-hidden rounded-full" aria-hidden="true">
            <svg viewBox="0 0 100 100" className="spin-slow absolute inset-0 h-full w-full text-blue" aria-hidden="true">
              <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeOpacity="0.35" strokeWidth="0.8" strokeDasharray="2 2" />
              {phases.map((_, i) => {
                const a = ((i + 0.5) / n) * 360 - 90; // arrowheads between phases, pointing clockwise
                return (
                  <path
                    key={i}
                    d="M-1.6 -2 L1.6 0 L-1.6 2"
                    fill="none"
                    stroke="var(--orange)"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    transform={`rotate(${a} 50 50) translate(90 50) rotate(90)`}
                  />
                );
              })}
            </svg>
            </div>

            <ol aria-label={`${agile.title}: ${phases.map((p) => p.title).join(", ")}`}>
              {phases.map((p, i) => {
                const a = ((i / n) * 360 - 90) * (Math.PI / 180);
                return (
                  <li
                    key={p.title}
                    className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-border bg-card px-3 py-1.5 text-sm font-semibold text-navy shadow-sm"
                    style={{ left: `${50 + 40 * Math.cos(a)}%`, top: `${50 + 40 * Math.sin(a)}%` }}
                  >
                    {p.title}
                  </li>
                );
              })}
            </ol>

            <div className="absolute inset-0 grid place-items-center text-center">
              <p className="max-w-[9rem] text-lg font-semibold leading-snug text-navy">{agile.title}</p>
            </div>
          </div>
          <p className="mx-auto mt-1 max-w-xs text-center text-sm text-muted">
            <span className="font-semibold uppercase tracking-wider text-orange">↻ {agile.next.title}</span>
            <span className="block">{agile.next.note}</span>
          </p>
        </div>

        <Connector />

        <ol className="grid gap-4" start={4}>
          {phases.slice(3).map((p, i) => (
            <AgileCard key={p.title} badge={num(i + 3)} p={p} />
          ))}
          <AgileCard badge="→" p={agile.delivered} tone="orange" />
        </ol>
      </div>
    </Reveal>
  );
}
