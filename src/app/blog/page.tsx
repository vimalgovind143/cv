import { getAllPosts, getAllTags } from '@/lib/blog';
import { BlogClient } from '@/components/blog/BlogClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog',
  description:
    'Articles about software engineering, system architecture, web development, and emerging technologies.',
  keywords: [
    '.NET Core',
    'C#',
    'SQL Server',
    'software architecture',
    'clean architecture',
    'enterprise software',
    'ERP',
    'Azure',
    'React',
    'TypeScript',
    'technical blog',
    'Vimal Govind Markkasseri',
  ],
  alternates: {
    canonical: 'https://cv.hellovg.win/blog',
  },
};

export default function BlogPage() {
  const allTags = getAllTags();
  const allPosts = getAllPosts();

  return (
    <>
      <div className="l-row pt-10">
        <div className="l-wide">
          <h1 className="l-display l-page-title">
            Notes on software engineering, architecture, and practical AI.
          </h1>
          <p className="l-lead mt-6">
            Field notes from building and modernizing enterprise systems with .NET, SQL Server, web
            platforms, and AI-assisted workflows.
          </p>
        </div>
      </div>

      {allPosts.length > 0 ? (
        <BlogClient posts={allPosts} tags={allTags} />
      ) : (
        <div className="l-row pt-10">
          <p className="l-wide l-note">No articles yet.</p>
        </div>
      )}
    </>
  );
}
