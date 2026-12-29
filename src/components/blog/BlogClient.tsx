'use client';

import { useState } from 'react';
import { TagFilter } from './TagFilter';
import { PostRow } from './PostRow';
import type { PostMeta } from '@/lib/blog';

const PAGE_SIZE = 20;

interface BlogClientProps {
  posts: PostMeta[];
  tags: string[];
}

export function BlogClient({ posts, tags }: BlogClientProps) {
  const [activeTag, setActiveTag] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = posts.filter((p) => {
    const matchesTag = activeTag ? p.tags.includes(activeTag) : true;
    const q = query.trim().toLowerCase();
    const matchesSearch =
      q === '' ||
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchesTag && matchesSearch;
  });
  const visiblePosts = filtered.slice(0, visibleCount);

  // Posts arrive newest first, so each year is one consecutive run.
  const years: { year: number; posts: PostMeta[] }[] = [];
  for (const post of visiblePosts) {
    const year = new Date(post.date).getUTCFullYear();
    const group = years[years.length - 1];
    if (group?.year === year) group.posts.push(post);
    else years.push({ year, posts: [post] });
  }

  const handleTagChange = (tag: string | null) => {
    setActiveTag(tag);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      <div className="l-row pt-10">
        <div className="l-wide">
          <label htmlFor="blog-search" className="mb-1.5 block font-semibold">
            Search articles
          </label>
          <input
            id="blog-search"
            type="search"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="border-input bg-background w-full max-w-[36rem] border px-3 py-2.5"
          />
          <div className="mt-4">
            <TagFilter tags={tags} activeTag={activeTag} onTagChange={handleTagChange} />
          </div>
          <p className="l-note mt-4" aria-live="polite">
            {filtered.length > 0
              ? `Showing ${visiblePosts.length} of ${filtered.length} articles`
              : 'No articles match. Clear the search or pick another topic.'}
          </p>
        </div>
      </div>

      {years.map((group) => (
        <section key={group.year} className="pt-11" aria-labelledby={`year-${group.year}`}>
          <div className="l-row pb-3">
            <h2 id={`year-${group.year}`} className="l-entry l-wide">
              {group.year}
            </h2>
          </div>
          {group.posts.map((post) => (
            <PostRow key={post.slug} post={post} figure={`${post.readingTime} min`} />
          ))}
        </section>
      ))}

      {visibleCount < filtered.length ? (
        <div className="l-row pt-6">
          <p className="l-main">
            <button
              type="button"
              onClick={() => setVisibleCount((current) => current + PAGE_SIZE)}
              className="l-link py-1.5"
            >
              Show more articles
            </button>
          </p>
        </div>
      ) : null}
    </>
  );
}
