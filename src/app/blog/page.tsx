"use client";

import { useState } from "react";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BookOpen,
  Search,
  ArrowRight,
  Clock,
  Calendar,
} from "lucide-react";
import { blogPosts, getAllTags } from "@/lib/blog-data";

const allTags = getAllTags();

export default function BlogPage() {
  const [selectedTag, setSelectedTag] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = blogPosts.filter((post) => {
    const matchesTag = !selectedTag || post.tags.includes(selectedTag);
    const matchesSearch =
      !searchQuery ||
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTag && matchesSearch;
  });

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-grid-pattern">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-transparent dark:from-blue-600/10" />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-20 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="font-heading text-4xl font-bold tracking-tight text-navy-950 dark:text-white sm:text-5xl">
              Blog & <span className="gradient-text">Resources</span>
            </h1>
            <p className="mt-4 text-lg text-navy-600 dark:text-slate-400">
              Insights on cloud security, AI, career development, and
              building security expertise.
            </p>
          </div>
        </div>
      </section>

      {/* Filters & Posts */}
      <section className="bg-white py-12 dark:bg-navy-950 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Search & Filters */}
          <div className="mb-12 space-y-4">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-navy-600/50 dark:text-slate-400/50" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-navy-950 placeholder:text-navy-600/50 focus:border-blue-600 focus:ring-1 focus:ring-blue-600 dark:border-navy-700 dark:bg-navy-800 dark:text-white dark:placeholder:text-slate-400/50"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedTag(null)}
                className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                  !selectedTag
                    ? "bg-blue-600 text-white"
                    : "bg-slate-100 text-navy-600 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-400 dark:hover:bg-navy-700"
                }`}
              >
                All
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() =>
                    setSelectedTag(selectedTag === tag ? null : tag)
                  }
                  className={`rounded-full px-3 py-1 text-sm font-medium transition-colors ${
                    selectedTag === tag
                      ? "bg-blue-600 text-white"
                      : "bg-slate-100 text-navy-600 hover:bg-slate-200 dark:bg-navy-800 dark:text-slate-400 dark:hover:bg-navy-700"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {/* Posts Grid */}
          {filteredPosts.length > 0 ? (
            <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
              {filteredPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="card-glow group rounded-2xl border border-slate-200/50 bg-slate-50 p-6 transition-all hover:-translate-y-1 dark:border-navy-700/50 dark:bg-navy-800/50"
                >
                  {/* Image placeholder */}
                  <div className="mb-4 flex h-44 items-center justify-center rounded-xl bg-gradient-to-br from-blue-600/10 to-blue-400/5 dark:from-blue-600/20 dark:to-blue-400/10">
                    <BookOpen className="h-10 w-10 text-blue-600/30 dark:text-blue-400/30" />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-blue-600/10 px-2.5 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-400/10 dark:text-blue-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h2 className="mt-3 text-lg font-semibold text-navy-950 transition-colors group-hover:text-blue-600 dark:text-white dark:group-hover:text-blue-400">
                    {post.title}
                  </h2>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-navy-600 dark:text-slate-400">
                    {post.excerpt}
                  </p>

                  <div className="mt-4 flex items-center gap-4 text-xs text-navy-600/70 dark:text-slate-400/70">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {new Date(post.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {post.readTime}
                    </span>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-blue-600 dark:text-blue-400">
                    Read More
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center">
              <BookOpen className="mx-auto h-12 w-12 text-navy-600/30 dark:text-slate-400/30" />
              <p className="mt-4 text-navy-600 dark:text-slate-400">
                No articles found matching your criteria.
              </p>
              <button
                onClick={() => {
                  setSelectedTag(null);
                  setSearchQuery("");
                }}
                className="mt-2 text-sm font-medium text-blue-600 dark:text-blue-400"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
