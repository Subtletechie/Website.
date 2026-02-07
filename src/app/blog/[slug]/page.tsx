import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Share2,
  Twitter,
  Linkedin,
  BookOpen,
  ArrowRight,
} from "lucide-react";
import { blogPosts, getPostBySlug } from "@/lib/blog-data";
import { NewsletterForm } from "@/components/NewsletterForm";
import { BlogPostJsonLd } from "@/components/JsonLd";

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.date,
      tags: post.tags,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.excerpt,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Find related posts (same tags, different post)
  const relatedPosts = blogPosts
    .filter(
      (p) =>
        p.slug !== post.slug &&
        p.tags.some((tag) => post.tags.includes(tag))
    )
    .slice(0, 2);

  // Simple markdown-to-HTML rendering for headings, code blocks, lists, bold, paragraphs
  const renderContent = (content: string) => {
    const lines = content.split("\n");
    const elements: string[] = [];
    let inCodeBlock = false;
    let codeContent = "";
    let codeLanguage = "";

    for (const line of lines) {
      if (line.startsWith("```")) {
        if (inCodeBlock) {
          elements.push(
            `<pre class="my-6 overflow-x-auto rounded-xl bg-navy-900 p-4 dark:bg-navy-800"><code class="text-sm text-slate-300">${codeContent.trim()}</code></pre>`
          );
          codeContent = "";
          inCodeBlock = false;
        } else {
          inCodeBlock = true;
          codeLanguage = line.slice(3);
        }
        continue;
      }

      if (inCodeBlock) {
        codeContent +=
          line
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;") + "\n";
        continue;
      }

      if (line.startsWith("## ")) {
        elements.push(
          `<h2 class="mb-4 mt-10 text-2xl font-bold text-navy-950 dark:text-white font-heading">${line.slice(3)}</h2>`
        );
      } else if (line.startsWith("### ")) {
        elements.push(
          `<h3 class="mb-3 mt-8 text-xl font-semibold text-navy-950 dark:text-white">${line.slice(4)}</h3>`
        );
      } else if (line.startsWith("- **")) {
        const processed = line
          .slice(2)
          .replace(/\*\*(.*?)\*\*/g, '<strong class="text-navy-950 dark:text-white">$1</strong>');
        elements.push(
          `<li class="ml-4 flex items-start gap-2 text-navy-600 dark:text-slate-400"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"></span>${processed}</li>`
        );
      } else if (line.startsWith("- ")) {
        elements.push(
          `<li class="ml-4 flex items-start gap-2 text-navy-600 dark:text-slate-400"><span class="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400"></span>${line.slice(2)}</li>`
        );
      } else if (/^\d+\.\s/.test(line)) {
        const text = line.replace(/^\d+\.\s/, "");
        elements.push(
          `<li class="ml-4 text-navy-600 dark:text-slate-400">${text}</li>`
        );
      } else if (line.trim() === "") {
        elements.push("<br />");
      } else {
        const processed = line.replace(
          /\*\*(.*?)\*\*/g,
          '<strong class="text-navy-950 dark:text-white">$1</strong>'
        );
        elements.push(
          `<p class="mb-4 leading-relaxed text-navy-600 dark:text-slate-400">${processed}</p>`
        );
      }
    }

    return elements.join("\n");
  };

  return (
    <>
      <BlogPostJsonLd
        title={post.title}
        description={post.excerpt}
        date={post.date}
        url={`https://subtletech.io/blog/${post.slug}`}
        tags={post.tags}
      />
      {/* Article Header */}
      <section className="bg-white pt-8 dark:bg-navy-950 sm:pt-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/blog"
            className="mb-8 inline-flex items-center gap-1 text-sm font-medium text-blue-600 transition-colors hover:text-blue-500 dark:text-blue-400"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Blog
          </Link>

          <div className="flex flex-wrap gap-2">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-blue-600/10 px-2.5 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-400/10 dark:text-blue-400"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="mt-4 font-heading text-3xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-4xl">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-navy-600 dark:text-slate-400">
            <span className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              {new Date(post.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-4 w-4" />
              {post.readTime}
            </span>
          </div>

          {/* Share buttons */}
          <div className="mt-6 flex items-center gap-3">
            <span className="flex items-center gap-1 text-sm text-navy-600 dark:text-slate-400">
              <Share2 className="h-4 w-4" />
              Share:
            </span>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(`https://subtletech.io/blog/${post.slug}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-navy-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-navy-800"
              aria-label="Share on Twitter"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(`https://subtletech.io/blog/${post.slug}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg p-2 text-navy-600 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-navy-800"
              aria-label="Share on LinkedIn"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Hero Image Placeholder */}
      <section className="bg-white dark:bg-navy-950">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex h-64 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-600/10 to-blue-400/5 dark:from-blue-600/20 dark:to-blue-400/10 sm:h-80">
            <BookOpen className="h-16 w-16 text-blue-600/20 dark:text-blue-400/20" />
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="bg-white pb-16 dark:bg-navy-950">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div
            className="prose-custom"
            dangerouslySetInnerHTML={{ __html: renderContent(post.content) }}
          />
        </article>
      </section>

      {/* Newsletter CTA */}
      <section className="bg-white dark:bg-navy-950">
        <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/50 bg-slate-50 p-8 dark:border-navy-700/50 dark:bg-navy-800/50">
            <h3 className="text-lg font-semibold text-navy-950 dark:text-white">
              Get More Insights
            </h3>
            <p className="mt-2 mb-4 text-sm text-navy-600 dark:text-slate-400">
              Weekly deep dives on cloud security, AI, and career growth
              delivered to your inbox.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="border-t border-slate-200/10 bg-white py-16 dark:border-navy-800/50 dark:bg-navy-900">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="mb-8 text-2xl font-bold text-navy-950 dark:text-white">
              Related Posts
            </h2>
            <div className="grid gap-8 md:grid-cols-2">
              {relatedPosts.map((relPost) => (
                <Link
                  key={relPost.slug}
                  href={`/blog/${relPost.slug}`}
                  className="card-glow group rounded-2xl border border-slate-200/50 bg-slate-50 p-6 transition-all hover:-translate-y-1 dark:border-navy-700/50 dark:bg-navy-800/50"
                >
                  <div className="flex flex-wrap gap-2">
                    {relPost.tags.slice(0, 2).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-blue-600/10 px-2.5 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-400/10 dark:text-blue-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="mt-3 text-lg font-semibold text-navy-950 group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    {relPost.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-sm text-navy-600 dark:text-slate-400">
                    {relPost.excerpt}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                    Read More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
