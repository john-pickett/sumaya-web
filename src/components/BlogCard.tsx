import Link from "next/link";

import { formatDate, getTopic, type PostMeta } from "@/lib/blog";

export default function BlogCard({ post }: { post: PostMeta }) {
  const topic = getTopic(post.tags);
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex h-full flex-col rounded-3xl p-6 text-white shadow-lg shadow-dusk/15 transition-transform hover:-translate-y-1"
      style={{ backgroundColor: topic.color }}
    >
      <p className="font-extrabold text-sun">{topic.name}</p>
      <h2 className="title mt-2 text-2xl leading-tight">{post.title}</h2>
      {post.excerpt && <p className="mt-3 line-clamp-3 font-semibold text-white/90">{post.excerpt}</p>}
      <p className="mt-auto pt-5 text-sm font-bold text-white/85">
        {[formatDate(post.date), `${post.readingTime} min read`].filter(Boolean).join(", ")}
      </p>
    </Link>
  );
}
