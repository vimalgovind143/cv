import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { RESUME_DATA } from '@/data/resume-data';
import { getAllPosts, type PostMeta } from '@/lib/blog';
import { generatePersonStructuredData } from '@/lib/structured-data';
import { CareerSection } from '@/components/CareerSection';
import { CopyEmailButton } from '@/components/CopyEmailButton';
import { OpenChatButton } from '@/components/OpenChatButton';
import { ProjectRows } from '@/components/ProjectRows';
import { PostRow } from '@/components/blog/PostRow';

export const metadata: Metadata = {
  title: { absolute: `${RESUME_DATA.name} - Enterprise .NET & ERP Engineer` },
  description: RESUME_DATA.about,
  keywords: [
    '.NET Core',
    'C#',
    'SQL Server',
    'Entity Framework',
    'ASP.NET',
    'senior software engineer',
    'full stack developer',
    'Bahrain',
    'ERP systems',
    RESUME_DATA.name,
  ],
  alternates: {
    canonical: 'https://cv.hellovg.win',
  },
};

const hasTag = (post: PostMeta, tags: string[]) => post.tags.some((tag) => tags.includes(tag));
const isAgentPost = (post: PostMeta) => hasTag(post, ['AI Agents', 'Agentic Development']);
const isPlatformPost = (post: PostMeta) =>
  hasTag(post, ['.NET', 'ERP']) && !hasTag(post, ['AI', 'AI Agents']);

export default function HomePage() {
  const posts = getAllPosts();
  const { contact } = RESUME_DATA;
  const writing = [
    { heading: 'ERP and .NET', posts: posts.filter(isPlatformPost).slice(0, 3) },
    { heading: 'AI agents in business software', posts: posts.filter(isAgentPost).slice(0, 3) },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(generatePersonStructuredData()) }}
      />

      <div className="l-row hero">
        <div className="l-wide">
          <h1 className="l-display">
            I design, build and modernize the ERP systems companies run on.
          </h1>
          <p className="l-lead mt-7">
            Enterprise software engineer in Manama, Bahrain. Since 2008 I&apos;ve taken payroll,
            accounting, inventory and trading systems from design to production on .NET and SQL
            Server.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
            <a className="l-button" href={`mailto:${contact.email}`}>
              Email me
            </a>
            <a className="l-link" href="#path">
              How I got here
            </a>
          </div>
        </div>
        <div className="portrait">
          <Image src={RESUME_DATA.avatarUrl} alt="Vimal Govind" width={460} height={460} priority />
          <p className="l-note">Available for backend and modernization work</p>
        </div>
      </div>

      <section id="work" className="pt-6" aria-labelledby="work-title">
        <div className="l-row pb-5">
          <h2 id="work-title" className="l-title l-wide">
            Nine projects across the business
          </h2>
        </div>
        <ProjectRows projects={RESUME_DATA.projects} />
      </section>

      <section id="path" className="l-section" aria-labelledby="path-title">
        <div className="l-row l-head">
          <div className="l-wide">
            <h2 id="path-title" className="l-title">
              From writing modules to owning the platform
            </h2>
            <p className="text-ink-2 mt-3.5 max-w-[38rem]">
              Eighteen years with one group of companies, taking on more of the system each time.
            </p>
          </div>
        </div>
        <CareerSection steps={RESUME_DATA.career} />
      </section>

      <section id="writing" className="l-section" aria-labelledby="writing-title">
        <div className="l-row l-head">
          <h2 id="writing-title" className="l-title l-wide">
            Notes from the work
          </h2>
        </div>
        <div className="space-y-11">
          {writing.map((group) => (
            <div key={group.heading}>
              <h3 className="pb-3 font-semibold">{group.heading}</h3>
              {group.posts.map((post) => (
                <PostRow key={post.slug} post={post} figure={`${post.readingTime} min`} />
              ))}
            </div>
          ))}
        </div>
        <div className="l-row pt-5">
          <p className="l-main">
            <Link className="l-link" href="/blog">
              All {posts.length} articles
            </Link>
          </p>
        </div>
      </section>

      <section id="contact" className="l-section" aria-labelledby="contact-title">
        <div className="l-row">
          <div className="l-wide">
            <h2 id="contact-title" className="l-title">
              Planning an ERP build or a modernization?
            </h2>
            <a className="contact-mail l-link mt-6" href={`mailto:${contact.email}`}>
              {contact.email}
            </a>
            <div className="mt-6 flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <CopyEmailButton email={contact.email} />
              {contact.social.map(({ name, url }) => (
                <a
                  key={name}
                  className="l-link"
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {name}
                </a>
              ))}
              <OpenChatButton />
            </div>
          </div>
          <p className="l-fig l-label self-end max-[46rem]:mt-6">
            Manama, Bahrain
            <br />
            GMT+3
          </p>
        </div>
      </section>
    </>
  );
}
