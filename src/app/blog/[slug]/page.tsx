import { getAllPosts, getAllPostSlugs, getPostBySlug, getRelatedPosts } from '@/lib/blog';
import { generateBlogPostStructuredData } from '@/lib/structured-data';
import { MarkdownRenderer } from '@/components/blog/MarkdownRenderer';
import { PostRow, formatPostDate } from '@/components/blog/PostRow';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

const BASE_URL = 'https://cv.hellovg.win';

interface BlogPostProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: BlogPostProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  return {
    title: post.title,
    description: post.excerpt,
    keywords: [
      ...post.tags,
      'software engineering',
      '.NET',
      'full stack',
      'Vimal Govind Markkasseri',
    ],
    alternates: {
      canonical: `${BASE_URL}/blog/${slug}`,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${BASE_URL}/blog/${slug}`,
      type: 'article',
      publishedTime: post.date,
      tags: post.tags,
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  // Newest first, so the next index is the older neighbour.
  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const neighbours = [
    { label: 'Older', post: allPosts[currentIndex + 1] },
    { label: 'Newer', post: currentIndex > 0 ? allPosts[currentIndex - 1] : undefined },
  ].flatMap(({ label, post }) => (post ? [{ label, post }] : []));
  const relatedPosts = getRelatedPosts(slug, post.tags, 3);

  const jsonLd = generateBlogPostStructuredData({
    title: post.title,
    excerpt: post.excerpt,
    date: post.date,
    slug,
    tags: post.tags,
  });

  return (
    <>
      <script
        type="application/ld+json"
        // biome-ignore lint/security/noDangerouslySetInnerHtmlWithChildren: structured data
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="l-row pt-4">
        <p className="l-wide print:hidden">
          <Link href="/blog" className="l-link inline-block py-1">
            All articles
          </Link>
        </p>
      </div>

      <article>
        <header className="l-row pt-6 pb-10">
          <h1 className="l-display l-wide text-[clamp(2rem,4vw,3rem)] leading-[1.05]">
            {post.title}
          </h1>
        </header>

        {/* Details come first in the source so phones show them above the body. */}
        <div className="l-row gap-y-8">
          <dl className="l-fig l-note space-y-3 self-start min-[46.01rem]:sticky min-[46.01rem]:top-8 min-[46.01rem]:col-start-3 min-[46.01rem]:row-start-1">
            <div>
              <dt className="sr-only">Published</dt>
              <dd>
                <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              </dd>
            </div>
            <div>
              <dt className="sr-only">Reading time</dt>
              <dd>{post.readingTime} min read</dd>
            </div>
            <div>
              <dt className="sr-only">Topics</dt>
              <dd>{post.tags.join(', ')}</dd>
            </div>
          </dl>
          <div className="l-wide min-w-0 min-[46.01rem]:row-start-1">
            <div className="max-w-[42rem]">
              <MarkdownRenderer content={post.contentHtml} />
            </div>
          </div>
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="l-section print:hidden" aria-labelledby="related-title">
          <div className="l-row pb-5">
            <h2 id="related-title" className="l-title l-wide">
              Related articles
            </h2>
          </div>
          {relatedPosts.map((related) => (
            <PostRow key={related.slug} post={related} figure={`${related.readingTime} min`} />
          ))}
        </section>
      )}

      {neighbours.length > 0 && (
        <nav className="pt-12 print:hidden" aria-label="Older and newer articles">
          {neighbours.map(({ label, post: neighbour }) => (
            <div key={label} className="l-row l-line">
              <span className="l-label">{label}</span>
              <Link
                href={`/blog/${neighbour.slug}`}
                className="hover:text-link l-main font-medium hover:underline hover:underline-offset-4"
              >
                {neighbour.title}
              </Link>
            </div>
          ))}
        </nav>
      )}
    </>
  );
}
