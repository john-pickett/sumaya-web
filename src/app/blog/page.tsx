import type { Metadata } from "next";

import BlogIndex from "@/components/BlogIndex";

export const metadata: Metadata = {
  title: "Blog",
  description: "Meditation tips, breathing techniques, and mindfulness guides from the Sumaya team.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogIndex page={1} />;
}
