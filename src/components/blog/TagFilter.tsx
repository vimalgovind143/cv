'use client';

interface TagFilterProps {
  tags: string[];
  activeTag: string | null;
  onTagChange: (tag: string | null) => void;
}

const PREFERRED_TAGS = [
  '.NET',
  'Architecture',
  'SQL Server',
  'AI',
  'Enterprise',
  'Semantic Kernel',
  'Performance',
  'Azure',
];

export function TagFilter({ tags, activeTag, onTagChange }: TagFilterProps) {
  const primaryTags = PREFERRED_TAGS.filter((tag) => tags.includes(tag));
  const moreTags = tags.filter((tag) => !primaryTags.includes(tag));
  const selectedMoreTag = activeTag && moreTags.includes(activeTag) ? activeTag : '';

  return (
    <div className="flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={() => onTagChange(null)}
        className={`min-h-11 rounded-md px-3 py-2 font-mono text-sm transition-all duration-200 ${
          activeTag === null
            ? 'bg-neon-green font-semibold text-[#0b1118]'
            : 'bg-card/75 text-muted-foreground hover:border-neon-green/50 hover:text-foreground'
        } border-border/80 border`}
      >
        All
      </button>

      {primaryTags.map((tag) => (
        <button
          type="button"
          key={tag}
          onClick={() => onTagChange(tag)}
          className={`min-h-11 rounded-md px-3 py-2 font-mono text-sm transition-all duration-200 ${
            activeTag === tag
              ? 'bg-neon-blue font-semibold text-[#0b1118]'
              : 'bg-card/75 text-muted-foreground hover:border-neon-blue/50 hover:text-foreground'
          } border-border/80 border`}
        >
          {tag}
        </button>
      ))}

      {moreTags.length > 0 ? (
        <div className="relative">
          <label htmlFor="blog-topic-filter" className="sr-only">
            More article topics
          </label>
          <select
            id="blog-topic-filter"
            value={selectedMoreTag}
            onChange={(event) => onTagChange(event.target.value || null)}
            className={`border-border/80 bg-card/75 min-h-11 rounded-md border px-3 py-2 font-mono text-sm transition-colors ${
              selectedMoreTag
                ? 'border-neon-blue/60 text-neon-blue'
                : 'text-muted-foreground hover:border-neon-blue/50 hover:text-foreground'
            }`}
          >
            <option value="">More topics</option>
            {moreTags.map((tag) => (
              <option key={tag} value={tag}>
                {tag}
              </option>
            ))}
          </select>
        </div>
      ) : null}
    </div>
  );
}
