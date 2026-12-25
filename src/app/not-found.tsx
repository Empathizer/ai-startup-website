import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-xl px-6 pb-32 pt-48 text-center">
      <h1 className="text-5xl font-semibold text-navy">404</h1>
      <p className="mt-4 text-muted">This page drifted away from the fleet.</p>
      <Link href="/" className="btn-primary mt-8 px-6 py-3">
        Back to home
      </Link>
    </section>
  );
}
