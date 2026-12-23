import Link from "next/link";

import BlogCard from "@/components/BlogCard";
import { DownloadBand } from "@/components/DownloadBand";
import { Hills, Sparkles } from "@/components/Scene";
import { StickyCta } from "@/components/StickyCta";
import { getAllPosts, getPageCount, POSTS_PER_PAGE } from "@/lib/blog";

const pageHref = (page: number) => (page === 1 ? "/blog" : `/blog/page/${page}`);

export default function BlogIndex({ page }: { page: number }) {
  const posts = getAllPosts();
  const shown = posts.slice((page - 1) * POSTS_PER_PAGE, page * POSTS_PER_PAGE);

  return (
    <>
      <section className="sky relative isolate overflow-hidden text-white">
        <Sparkles />
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-28 md:pt-16 md:pb-44">
          <h1 className="title text-5xl sm:text-6xl">Mindfulness, simplified</h1>
          <p className="mt-4 max-w-xl text-lg font-semibold text-pretty text-white/95 sm:text-xl">
            Practical guides on meditation, breathing and building a calmer daily life.
          </p>
        </div>
        <Hills />
      </section>

      <section className="bg-lavender py-12 sm:py-16" aria-label="Posts">
        <div className="mx-auto max-w-6xl px-4">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {shown.map((post) => (
              <li key={post.slug}>
                <BlogCard post={post} />
              </li>
            ))}
          </ul>
          <Pagination page={page} />
        </div>
      </section>

      <DownloadBand location="blog" title="Less reading, more breathing" text="Sumaya is free, with no account and no ads." />
      <StickyCta />
    </>
  );
}

function Pagination({ page }: { page: number }) {
  const count = getPageCount();
  if (count === 1) return null;
  const step = "rounded-full bg-dusk px-6 py-3 font-extrabold text-white hover:bg-violet";
  return (
    <nav aria-label="Blog pages" className="mt-12 flex flex-wrap items-center justify-center gap-x-2 gap-y-4">
      {page > 1 && (
        <Link href={pageHref(page - 1)} rel="prev" className={`${step} order-1`}>
          Newer
        </Link>
      )}
      <ul className="order-first flex w-full justify-center gap-1 sm:order-2 sm:w-auto sm:px-2">
        {Array.from({ length: count }, (_, i) => i + 1).map((n) => (
          <li key={n}>
            <Link
              href={pageHref(n)}
              aria-label={`Page ${n}`}
              aria-current={n === page ? "page" : undefined}
              className={`grid h-11 w-11 place-items-center rounded-full text-lg font-extrabold ${
                n === page ? "bg-sun text-ink" : "text-dusk hover:bg-white/60"
              }`}
            >
              {n}
            </Link>
          </li>
        ))}
      </ul>
      {page < count && (
        <Link href={pageHref(page + 1)} rel="next" className={`${step} order-3`}>
          Older
        </Link>
      )}
    </nav>
  );
}
