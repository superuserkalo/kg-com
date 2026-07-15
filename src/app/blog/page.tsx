import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { blogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog | Kaloyan Gantchev",
  description: "Writing and notes by Kaloyan Gantchev.",
};

export default function BlogPage() {
  return (
    <main className="site-main page-main">
      <header className="page-heading">
        <h1>Blog</h1>
        <p>
          Ramblings, notes, and practical lessons from building software and
          learning in public.
        </p>
      </header>

      <section className="post-list" aria-label="Writing">
        {blogPosts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="post-row">
            <span className="post-date">
              {new Intl.DateTimeFormat("en", {
                month: "short",
                day: "numeric",
                year: "numeric",
              }).format(new Date(`${post.date}T00:00:00`))}
            </span>
            <span className="post-copy">
              <span className="post-title">{post.title}</span>
              <span className="post-summary">{post.summary}</span>
            </span>
            <span className="post-meta">
              {post.readingTime}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
