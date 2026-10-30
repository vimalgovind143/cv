'use client';

import { useState } from 'react';
import { TagFilter } from './TagFilter';
import { ArticleCard } from './ArticleCard';
import { Reveal } from '@/components/motion';
import type { PostMeta } from '@/lib/blog';
import { Search } from 'lucide-react';

const PAGE_SIZE = 9;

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

  const handleTagChange = (tag: string | null) => {
    setActiveTag(tag);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <>
      {/* Search input */}
      <div className="relative mb-6">
        <Search className="text-muted-foreground absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2" />
        <input
          type="search"
          aria-label="Search articles"
          placeholder="Search articles…"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setVisibleCount(PAGE_SIZE);
          }}
          className="border-border/80 bg-card/75 text-foreground placeholder:text-muted-foreground focus:border-neon-green/60 w-full rounded-lg border py-3 pr-4 pl-9 text-sm focus:outline-none"
        />
      </div>

      <div className="mb-10">
        <TagFilter tags={tags} activeTag={activeTag} onTagChange={handleTagChange} />
      </div>

      {filtered.length > 0 ? (
        <>
          <p className="text-muted-foreground mb-4 font-mono text-xs" aria-live="polite">
            Showing {visiblePosts.length} of {filtered.length} articles
          </p>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post, index) => (
              <Reveal key={post.slug} delay={Math.min(index, 8) * 0.06} className="h-full">
                <ArticleCard post={post} />
              </Reveal>
            ))}
          </div>
          {visibleCount < filtered.length ? (
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={() => setVisibleCount((current) => current + PAGE_SIZE)}
                className="border-border bg-card/75 text-foreground hover:border-neon-green/60 hover:text-neon-green min-h-11 rounded-md border px-5 py-2 font-mono text-sm transition-colors"
              >
                Show more articles
              </button>
            </div>
          ) : null}
        </>
      ) : (
        <p className="text-muted-foreground font-mono">No articles found.</p>
      )}
    </>
  );
}
