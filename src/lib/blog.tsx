import type { ComponentType } from "react";
import WordsMatterNowMoreThanEver from "../../content/blog/words-matter-now-more-than-ever/index.mdx";
import StateOfModelsJuly2026 from "../../content/blog/state-of-models-july-2026/index.mdx";

export type BlogPostMeta = {
  title: string;
  date: string;
  summary: string;
  readingTime: string;
};

export type BlogPost = BlogPostMeta & {
  slug: string;
  Content: ComponentType;
};

export const blogPosts = [
  {
    slug: "state-of-models-july-2026",
    title: "State of Models — July 2026",
    date: "2026-07-11",
    summary:
      "The best models for developers right now, and why price-per-task is starting to matter more than raw benchmark scores.",
    readingTime: "4 min read",
    Content: StateOfModelsJuly2026,
  },
  {
    slug: "words-matter-now-more-than-ever",
    title: "Words matter now more than ever",
    date: "2026-07-07",
    summary:
      "On \"Pythonic,\" compressed knowledge, and why an LLM acts as a mirror for the vocabulary you already bring to it.",
    readingTime: "3 min read",
    Content: WordsMatterNowMoreThanEver,
  },
].sort((a, b) => b.date.localeCompare(a.date)) satisfies BlogPost[];

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}
