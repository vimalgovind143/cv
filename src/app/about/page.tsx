import type { Metadata } from 'next';
import { RESUME_DATA } from '@/data/resume-data';
import { ResumeExportButton } from '@/components/ResumeExportButton';

export const metadata: Metadata = {
  title: 'Resume',
  description: `Experience, skills, and education for ${RESUME_DATA.name}, enterprise .NET and ERP engineer.`,
  alternates: {
    canonical: `${RESUME_DATA.personalWebsiteUrl}/about`,
  },
};

const skillGroups = [
  {
    title: 'Backend',
    skills: ['.NET Core', 'ASP.NET', 'Entity Framework Core', 'REST APIs', 'Web APIs', 'SignalR'],
  },
  {
    title: 'Frontend',
    skills: ['React', 'Angular', 'TypeScript', 'JavaScript', 'HTML/CSS'],
  },
  {
    title: 'Architecture',
    skills: [
      'Clean Architecture',
      'SOLID Principles',
      'Microservices Architecture',
      'System Architecture',
      'Performance Optimization',
    ],
  },
  {
    title: 'Data & Infrastructure',
    skills: [
      'SQL Server',
      'Database Design',
      'Docker',
      'Kubernetes',
      'Azure',
      'Cloud Infrastructure',
    ],
  },
  {
    title: 'Business Domains',
    skills: [
      'ERP Systems',
      'Accounting Systems',
      'Payroll Systems',
      'Inventory Management',
      'Business Process Analysis',
    ],
  },
  {
    title: 'Applied AI & Agentic Development',
    skills: [
      'Agentic Development',
      'Codex',
      'Claude Code',
      'Grok',
      'MCP',
      'Semantic Kernel',
      'Azure OpenAI',
      'Microsoft.Extensions.AI',
      'AI Agents',
      'Function Calling',
      'RAG',
    ],
  },
];

export default function AboutPage() {
  const { contact } = RESUME_DATA;

  return (
    <>
      <div className="l-row pt-8 md:pt-14 print:pt-0">
        <div className="l-wide">
          {/* The site header is not printed, so the paper CV carries the name here. */}
          <p className="l-title hidden print:mb-2 print:block">{RESUME_DATA.name}</p>
          <h1 className="l-display l-page-title">
            Engineering reliable ERP systems from architecture through operations.
          </h1>
          <p className="l-lead mt-6">{RESUME_DATA.summary}</p>
          <div className="mt-7 print:hidden">
            <ResumeExportButton />
          </div>
        </div>
        <address className="l-fig self-end not-italic max-[46rem]:mt-7">
          <a className="l-link block" href={`mailto:${contact.email}`}>
            {contact.email}
          </a>
          <a
            className="l-link block"
            href={RESUME_DATA.locationLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {RESUME_DATA.location}
          </a>
          <a
            className="l-link block"
            href={RESUME_DATA.personalWebsiteUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            cv.hellovg.win
          </a>
        </address>
      </div>

      <section className="l-section" aria-labelledby="experience-title">
        <div className="l-row l-head print:break-after-avoid">
          <h2 id="experience-title" className="l-title l-wide">
            Work experience
          </h2>
        </div>
        {RESUME_DATA.work.map((job) => (
          <article
            key={job.title}
            className="l-row l-line print-break-avoid py-7 last:border-b print:py-3"
          >
            <p className="l-label">
              {job.start} to {job.end === 'Current' ? 'today' : job.end}
            </p>
            <div className="l-main">
              <h3 className="l-entry">{job.title}</h3>
              <p className="l-note mt-1">
                {job.link ? (
                  <a className="l-link" href={job.link} target="_blank" rel="noopener noreferrer">
                    {job.company}
                  </a>
                ) : (
                  job.company
                )}
              </p>
              <p className="mt-3 max-w-[36rem]">{job.description}</p>
              <ul className="marker:text-ink-2 mt-3 max-w-[36rem] list-disc space-y-1.5 pl-5">
                {job.achievements.map((achievement) => (
                  <li key={achievement}>{achievement}</li>
                ))}
              </ul>
            </div>
            <p className="l-label l-fig max-[46rem]:mt-2">{job.badges.join(', ')}</p>
          </article>
        ))}
      </section>

      <section className="l-section" aria-labelledby="skills-title">
        <div className="l-row l-head print:break-after-avoid">
          <h2 id="skills-title" className="l-title l-wide">
            Skills
          </h2>
        </div>
        {skillGroups.map((group) => (
          <div key={group.title} className="l-row l-line print-break-avoid last:border-b">
            <h3 className="l-label">{group.title}</h3>
            <p className="l-main">{group.skills.join(', ')}</p>
          </div>
        ))}
      </section>

      <section className="l-section" aria-labelledby="education-title">
        <div className="l-row l-head print:break-after-avoid">
          <h2 id="education-title" className="l-title l-wide">
            Education
          </h2>
        </div>
        {RESUME_DATA.education.map((edu) => (
          <div key={edu.school} className="l-row l-line print-break-avoid last:border-b">
            <p className="l-label">
              {edu.start} to {edu.end}
            </p>
            <div className="l-main">
              <h3 className="l-entry">{edu.degree}</h3>
              <p className="l-note mt-1">{edu.school}</p>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
