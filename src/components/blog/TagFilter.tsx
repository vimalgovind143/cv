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

  const buttonClass = (isActive: boolean) =>
    `py-1.5 ${
      isActive
        ? 'font-semibold underline decoration-2 underline-offset-[0.3em]'
        : 'text-ink-2 hover:text-link'
    }`;

  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
      <button
        type="button"
        aria-pressed={activeTag === null}
        onClick={() => onTagChange(null)}
        className={buttonClass(activeTag === null)}
      >
        All
      </button>

      {primaryTags.map((tag) => (
        <button
          type="button"
          key={tag}
          aria-pressed={activeTag === tag}
          onClick={() => onTagChange(tag)}
          className={buttonClass(activeTag === tag)}
        >
          {tag}
        </button>
      ))}

      {moreTags.length > 0 ? (
        <div>
          <label htmlFor="blog-topic-filter" className="sr-only">
            More article topics
          </label>
          <select
            id="blog-topic-filter"
            value={selectedMoreTag}
            onChange={(event) => onTagChange(event.target.value || null)}
            className={`bg-background border-input border px-2 py-1.5 ${
              selectedMoreTag ? 'font-semibold' : 'text-ink-2'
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
