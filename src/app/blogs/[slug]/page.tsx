'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useBlog } from '@/hooks/usePortfolioData';

export default function BlogDetailPage() {
  const params = useParams();
  const slug = typeof params?.slug === 'string' ? params.slug : '';
  const { data: blog, loading, error } = useBlog(slug);

  if (loading) {
    return (
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <div className="animate-pulse space-y-6">
            <div className="h-4 w-24 bg-slate-200 dark:bg-slate-800 rounded-full" />
            <div className="h-10 w-3/4 bg-slate-200 dark:bg-slate-800 rounded-xl" />
            <div className="h-4 w-48 bg-slate-200 dark:bg-slate-800 rounded-full" />
            <div className="space-y-3 mt-10">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="h-4 bg-slate-200 dark:bg-slate-800 rounded-full"
                  style={{ width: `${80 + Math.random() * 20}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (error || !blog) {
    return (
      <section className="py-24 relative overflow-hidden">
        <div className="max-w-3xl mx-auto px-6 relative z-10 text-center">
          <div className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-12">
            <div className="text-6xl mb-6">📄</div>
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              Article Not Found
            </h1>
            <p className="text-slate-600 dark:text-slate-300 mb-8">
              {error || "The blog post you're looking for doesn't exist."}
            </p>
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-xl transition-colors"
            >
              ← Back to Articles
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-16 md:py-24 relative overflow-hidden">
      <div className="max-w-3xl mx-auto px-6 relative z-10">

        {/* Back link */}
        <div className="mb-10">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            Back to Articles
          </Link>
        </div>

        {/* Article header */}
        <header className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-purple-50 dark:bg-slate-800/80 text-purple-700 dark:text-purple-400 text-xs font-medium rounded-full border border-purple-200/60 dark:border-slate-700/50">
              {blog.category}
            </span>
            <span className="text-sm text-slate-500 dark:text-slate-400">{blog.readTime}</span>
            <span className="text-sm text-slate-500 dark:text-slate-400">• {blog.date}</span>
          </div>

          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 dark:text-white leading-tight mb-6">
            {blog.title}
          </h1>

          <p className="text-lg md:text-xl text-slate-600 dark:text-slate-300 leading-relaxed border-l-4 border-purple-500/60 pl-5">
            {blog.excerpt}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-6">
            {blog.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 text-xs text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/60 rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        {/* Divider */}
        <div className="border-t border-slate-200 dark:border-slate-800 mb-10" />

        {/* Article content */}
        <article className="bg-white/80 dark:bg-slate-900/50 backdrop-blur-xl border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-10">
          {blog.content ? (
            <div className="prose prose-slate dark:prose-invert prose-lg max-w-none
              prose-headings:font-bold prose-headings:text-slate-900 dark:prose-headings:text-white
              prose-p:text-slate-700 dark:prose-p:text-slate-300 prose-p:leading-relaxed
              prose-a:text-purple-600 dark:prose-a:text-purple-400 prose-a:no-underline hover:prose-a:underline
              prose-code:text-purple-600 dark:prose-code:text-purple-400 prose-code:bg-purple-50 dark:prose-code:bg-slate-800 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded
              prose-pre:bg-slate-900 dark:prose-pre:bg-slate-950 prose-pre:border prose-pre:border-slate-700
              prose-blockquote:border-l-purple-500 prose-blockquote:text-slate-600 dark:prose-blockquote:text-slate-400
              prose-strong:text-slate-900 dark:prose-strong:text-white
              prose-li:text-slate-700 dark:prose-li:text-slate-300">
              {/* Render content — supports plain text. For rich content, use a markdown renderer */}
              {blog.content.split('\n').map((paragraph, idx) =>
                paragraph.trim() ? (
                  <p key={idx}>{paragraph}</p>
                ) : (
                  <br key={idx} />
                )
              )}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">✍️</div>
              <p className="text-slate-500 dark:text-slate-400 text-lg">
                Full article content coming soon.
              </p>
            </div>
          )}
        </article>

        {/* Footer navigation */}
        <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-800 flex justify-between items-center">
          <Link
            href="/blogs"
            className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors group"
          >
            <span className="group-hover:-translate-x-1 transition-transform">←</span>
            All Articles
          </Link>
          <span className="text-sm text-slate-400 dark:text-slate-500">
            {blog.readTime}
          </span>
        </div>

      </div>
    </section>
  );
}
