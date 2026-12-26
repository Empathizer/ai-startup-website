import type { Metadata } from "next";

// The admin area is private: keep it out of search engines.
export const metadata: Metadata = {
  title: { default: "Blog admin", template: "%s · Blog admin" },
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return children;
}
