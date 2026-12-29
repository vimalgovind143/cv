import Link from 'next/link';
import { RESUME_DATA } from '@/data/resume-data';

const subscribeHref = `mailto:${RESUME_DATA.contact.email}?subject=Subscribe%20to%20your%20newsletter&body=Hey%20Vimal%2C%20please%20add%20me%20to%20your%20mailing%20list!`;

export function Footer() {
  return (
    <footer className="l-row site-footer print:hidden">
      <span>{new Date().getFullYear()}</span>
      <span>
        New articles by{' '}
        <a className="l-link" href={subscribeHref}>
          email
        </a>{' '}
        or{' '}
        <a className="l-link" href="/feed.xml">
          RSS
        </a>
      </span>
      <span className="l-fig">
        <Link className="l-link" href="/about">
          Print the CV
        </Link>
      </span>
    </footer>
  );
}
