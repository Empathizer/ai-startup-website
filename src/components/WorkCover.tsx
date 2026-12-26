/**
 * Cover for work that has no screenshot (desktop apps such as Vertumnus, PROTEUS and Legend Tailor ERP).
 * It shows the product name and its real "How it works" steps, not a made-up screen.
 */
const accents: Record<string, { dot: string; glow: string; text: string }> = {
  vertumnus: { dot: "bg-orange", glow: "bg-orange/35", text: "text-orange" },
  proteus: { dot: "bg-[#38bdf8]", glow: "bg-[#38bdf8]/30", text: "text-[#7dd3fc]" },
  "legend-erp": { dot: "bg-[#f5c451]", glow: "bg-[#f5c451]/25", text: "text-[#f5c451]" },
};
const fallback = { dot: "bg-blue", glow: "bg-blue/40", text: "text-[#93b4ff]" };

export default function WorkCover({ id, title, category, steps, large = false }: { id: string; title: string; category: string; steps: string[]; large?: boolean }) {
  const a = accents[id] ?? fallback;
  return (
    <div className="absolute inset-0 overflow-hidden bg-navy text-white" role="img" aria-label={`${title}: ${steps.join(", then ")}`}>
      <span className={`absolute -right-16 -top-16 h-56 w-56 rounded-full blur-3xl ${a.glow}`} aria-hidden="true" />
      <div className={`relative flex h-full flex-col justify-between ${large ? "p-8 sm:p-10" : "p-6"}`} aria-hidden="true">
        <div>
          <p className={`text-[11px] font-semibold uppercase tracking-[0.16em] ${a.text}`}>{category}</p>
          <p className={`mt-2 font-black tracking-tight ${large ? "text-4xl sm:text-5xl" : "text-3xl"}`}>{title}</p>
        </div>
        {steps.length > 0 && (
          <ol className={`grid grid-cols-4 gap-2 ${large ? "sm:gap-3" : ""}`}>
            {steps.slice(0, 4).map((s, i) => (
              <li key={s} className="relative">
                {/* connector to the next step */}
                {i < Math.min(steps.length, 4) - 1 && <span className="absolute left-3 right-[-0.5rem] top-[0.7rem] h-px bg-white/20" />}
                <span className={`relative grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold text-navy ${a.dot}`}>{i + 1}</span>
                <span className={`mt-2 block font-semibold leading-tight text-white/85 ${large ? "text-sm" : "text-[11px]"}`}>{s}</span>
              </li>
            ))}
          </ol>
        )}
      </div>
    </div>
  );
}
