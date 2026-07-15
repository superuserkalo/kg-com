import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts, getBlogPost } from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) {
    return {
      title: "Writing | Kaloyan Gantchev",
    };
  }

  return {
    title: `${post.title} | Kaloyan Gantchev`,
    description: post.summary,
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);

  if (!post) notFound();

  const { Content } = post;

  return (
    <main className="site-main article-main">
      <article className="article-shell">
        <Link href="/blog" className="back-link">
          Back to blog
        </Link>
        <header className="article-header">
          <h1>{post.title}</h1>
          <p>{post.summary}</p>
          <div className="article-meta">
            <time dateTime={post.date}>
              {new Intl.DateTimeFormat("en", {
                month: "long",
                day: "numeric",
                year: "numeric",
              }).format(new Date(`${post.date}T00:00:00`))}
            </time>
            <span>{post.readingTime}</span>
          </div>
        </header>
        <div className="article-body">
          <Content />
        </div>
      </article>
    </main>
  );
}
