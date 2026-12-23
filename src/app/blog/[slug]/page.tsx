import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { AppCta, withAppCtas } from "@/components/AppCta";
import { DownloadBand } from "@/components/DownloadBand";
import { StickyCta } from "@/components/StickyCta";
import { formatDate, getAllPostSlugs, getPost, getTopic } from "@/lib/blog";
import { SITE_URL } from "@/config/links";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};

  const title = post.seoTitle ?? post.title;
  const description = post.seoDescription ?? post.excerpt;
  const url = `/blog/${slug}`;
  const keywords = post.keywords.length > 0 ? post.keywords : post.tags;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: url,
    },
    authors: [{ name: post.author }],
    openGraph: {
      type: "article",
      title,
      description,
      url: `${SITE_URL}/blog/${slug}`,
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
      images: [{ url: "/icon.png", width: 1024, height: 1024, alt: "Sumaya" }],
    },
    twitter: {
      card: "summary",
      title,
      description,
      images: ["/icon.png"],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const topic = getTopic(post.tags);

  return (
    <>
      <header className="py-12 text-white sm:py-20" style={{ backgroundColor: topic.color }}>
        <div className="mx-auto max-w-3xl px-4">
          <Link href="/blog" className="font-extrabold underline underline-offset-4">
            All posts
          </Link>
          <h1 className="title mt-6 text-4xl sm:text-5xl">{post.title}</h1>
          {post.excerpt && <p className="mt-5 text-lg font-semibold text-pretty text-white/95 sm:text-xl">{post.excerpt}</p>}
          <p className="mt-6 font-bold text-white/90">
            {[post.author, formatDate(post.date), `${post.readingTime} min read`].filter(Boolean).join(", ")}
          </p>
        </div>
      </header>

      <div className="bg-[#f3edfd] py-10 sm:py-14">
        <div className="mx-auto max-w-3xl px-4">
          <article className="prose prose-lg max-w-none font-medium text-ink prose-headings:font-display prose-headings:font-semibold prose-headings:text-dusk prose-a:font-bold prose-a:text-violet prose-a:underline-offset-4 prose-strong:text-ink prose-li:marker:text-iris prose-hr:border-mist">
            <MDXRemote source={withAppCtas(post.content)} components={{ AppCta }} />
          </article>
        </div>
      </div>

      <DownloadBand location="post_end" title="Ready for a quiet minute?" text="Breathing exercises and a simple meditation timer, free on your phone." />
      <StickyCta />
    </>
  );
}
