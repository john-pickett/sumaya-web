import fs from "fs";
import path from "path";
import matter from "gray-matter";

const BLOG_DIR = path.join(process.cwd(), "content/blog");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  seoTitle: string | undefined;
  seoDescription: string | undefined;
  keywords: string[];
  tags: string[];
  author: string;
  readingTime: number;
}

export interface Post extends PostMeta {
  content: string;
}

function calcReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export function getAllPostSlugs(): string[] {
  if (!fs.existsSync(BLOG_DIR)) return [];
  return fs
    .readdirSync(BLOG_DIR)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"))
    .map((f) => f.replace(/\.(mdx|md)$/, ""));
}

export function getPost(slug: string): Post | null {
  const mdxPath = path.join(BLOG_DIR, `${slug}.mdx`);
  const mdPath = path.join(BLOG_DIR, `${slug}.md`);
  const filePath = fs.existsSync(mdxPath) ? mdxPath : mdPath;
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return {
    slug,
    title: data.title ?? slug,
    date: data.date ? String(data.date) : "",
    excerpt: data.excerpt ?? "",
    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,
    keywords: data.keywords ?? [],
    tags: data.tags ?? [],
    author: data.author ?? "Sumaya Team",
    readingTime: calcReadingTime(content),
    content,
  };
}

export function getAllPosts(): PostMeta[] {
  return getAllPostSlugs()
    .map((slug) => {
      const post = getPost(slug);
      if (!post) return null;
      return {
        slug: post.slug,
        title: post.title,
        date: post.date,
        excerpt: post.excerpt,
        seoTitle: post.seoTitle,
        seoDescription: post.seoDescription,
        keywords: post.keywords,
        tags: post.tags,
        author: post.author,
        readingTime: post.readingTime,
      };
    })
    .filter((p): p is PostMeta => p !== null)
    .sort((a, b) => b.date.localeCompare(a.date) || a.slug.localeCompare(b.slug));
}

export const POSTS_PER_PAGE = 12;

export function getPageCount(): number {
  return Math.max(1, Math.ceil(getAllPostSlugs().length / POSTS_PER_PAGE));
}

export function formatDate(date: string): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

// The first topic whose tags match a post gives it its name and color, so the most specific come first.
const TOPICS = [
  { name: "Sleep", color: "#33276b", tags: ["Sleep"] },
  { name: "Focus", color: "#86305a", tags: ["Focus", "Productivity", "Study", "Writing"] },
  { name: "Anxiety", color: "#5b4796", tags: ["Anxiety", "Anxiety Support", "Overwhelm"] },
  { name: "Stress", color: "#9a4327", tags: ["Stress", "Stress Relief", "Work Stress", "Work", "Work Wellbeing", "Burnout"] },
  { name: "Beginners", color: "#2c6049", tags: ["Beginners", "Habits", "Meditation Habit", "Guide", "Benefits"] },
  { name: "Breathing", color: "#2b5677", tags: ["Breathing"] },
];

export function getTopic(tags: string[]): { name: string; color: string } {
  return TOPICS.find((topic) => topic.tags.some((tag) => tags.includes(tag))) ?? { name: "Meditation", color: "#5b4796" };
}
