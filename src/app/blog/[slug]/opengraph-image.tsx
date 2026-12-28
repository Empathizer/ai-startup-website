import { ImageResponse } from "next/og";
import { getPost, getPosts } from "@/lib/blog";
import { site } from "@/lib/site";

// The preview image shown when a blog post is shared on LinkedIn, X, WhatsApp, etc.
export const alt = `${site.name} blog`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// one image per post, made at build time
export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = getPost((await params).slug);
  const title = post?.title ?? site.name;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "linear-gradient(135deg, #0F172A 50%, #3730A3 120%)",
          color: "#F8FAFC",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", fontSize: 26, letterSpacing: 4, textTransform: "uppercase", color: "#94A3B8" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#F97316", marginRight: 16 }} />
          {post?.category ?? "Insights"}
        </div>
        <div style={{ fontSize: title.length > 60 ? 60 : 68, fontWeight: 700, lineHeight: 1.12, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 30 }}>
          <div style={{ fontWeight: 700 }}>{site.name}</div>
          <div style={{ width: 220, height: 6, borderRadius: 3, background: "linear-gradient(90deg, #2563EB, #F97316)" }} />
        </div>
      </div>
    ),
    size,
  );
}
