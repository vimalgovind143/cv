import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="l-row pt-8 md:pt-14">
      <div className="l-wide">
        <h1 className="l-display l-page-title">This page doesn&apos;t exist.</h1>
        <p className="l-lead mt-6">
          Try the{' '}
          <Link className="l-link" href="/projects">
            projects
          </Link>
          , the{' '}
          <Link className="l-link" href="/blog">
            articles
          </Link>{' '}
          or the{' '}
          <Link className="l-link" href="/">
            homepage
          </Link>
          .
        </p>
      </div>
    </div>
  );
}
