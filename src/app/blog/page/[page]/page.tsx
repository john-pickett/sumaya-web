import type { Metadata } from "next";

import BlogIndex from "@/components/BlogIndex";
import { getPageCount } from "@/lib/blog";

interface Props {
  params: Promise<{ page: string }>;
}

// Page 1 is /blog. Any page that isn't listed here is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return Array.from({ length: getPageCount() - 1 }, (_, i) => ({ page: String(i + 2) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  return {
    title: `Blog, page ${page}`,
    description: "Meditation tips, breathing techniques, and mindfulness guides from the Sumaya team.",
    alternates: { canonical: `/blog/page/${page}` },
  };
}

export default async function BlogPageN({ params }: Props) {
  const { page } = await params;
  return <BlogIndex page={Number(page)} />;
}
