import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { requireAdmin } from "@/lib/auth";
import { getPostById } from "@/lib/blog";
import PostForm from "../PostForm";
import { AdminHero } from "../ui";

export const metadata: Metadata = { title: "Edit post" };

export default function EditPostPage({ searchParams }: PageProps<"/admin/edit">) {
  return (
    <>
      <AdminHero title="Edit post" />
      <section className="mx-auto max-w-3xl px-6 py-12">
        <Suspense fallback={<p className="text-muted">Loading…</p>}>
          <Guarded searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}

async function Guarded({ searchParams }: { searchParams: PageProps<"/admin/edit">["searchParams"] }) {
  await requireAdmin();
  const { id } = await searchParams;
  const post = typeof id === "string" ? await getPostById(id) : null;
  if (!post) notFound();
  return <PostForm post={post} />;
}
