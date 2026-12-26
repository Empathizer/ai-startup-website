import type { Metadata } from "next";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import PostForm from "../PostForm";
import { AdminHero } from "../ui";

export const metadata: Metadata = { title: "New post" };

export default function NewPostPage() {
  return (
    <>
      <AdminHero title="New post" />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
          <Guarded />
        </Suspense>
      </section>
    </>
  );
}

async function Guarded() {
  await requireAdmin();
  return <PostForm />;
}
