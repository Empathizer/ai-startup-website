import type { ReactNode } from "react";

/** Navy band at the top of admin pages (also keeps the site header readable). */
export function AdminHero({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="hero">
      <div className="mx-auto flex max-w-5xl flex-wrap items-end justify-between gap-4 px-6 pb-10 pt-36">
        <div>
          <p className="text-sm font-semibold text-orange">Blog admin</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        </div>
        {children}
      </div>
    </section>
  );
}

export function Notice({ tone = "info", children }: { tone?: "info" | "error" | "success"; children: ReactNode }) {
  const styles = { info: "border-blue/30 bg-blue/5 text-navy", error: "border-red-300 bg-red-50 text-red-800", success: "border-green-300 bg-green-50 text-green-800" };
  return (
    <p role={tone === "error" ? "alert" : "status"} className={`rounded-xl border px-4 py-3 text-sm ${styles[tone]}`}>
      {children}
    </p>
  );
}
