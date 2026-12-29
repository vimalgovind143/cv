import Link from 'next/link';
import type { PostMeta } from '@/lib/blog';

export function formatPostDate(date: string) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

interface PostRowProps {
  post: Pick<PostMeta, 'slug' | 'title' | 'date'>;
  /** What the figure column shows, such as the reading time. */
  figure: string;
}

/** One article on a ruled line: date, title, figure. */
export function PostRow({ post, figure }: PostRowProps) {
  return (
    <div className="l-row l-line">
      <time className="l-label" dateTime={post.date}>
        {formatPostDate(post.date)}
      </time>
      <Link
        href={`/blog/${post.slug}`}
        className="hover:text-link pr-6 font-medium hover:underline hover:underline-offset-4"
      >
        {post.title}
      </Link>
      <span className="l-fig l-label max-[46rem]:hidden">{figure}</span>
    </div>
  );
}
