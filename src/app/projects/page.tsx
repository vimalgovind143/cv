import type { Metadata } from 'next';
import { RESUME_DATA } from '@/data/resume-data';
import { ErpIssueDemo } from '@/components/ErpIssueDemo';
import { projectAnchor } from '@/components/ProjectRows';

export const metadata: Metadata = {
  title: 'Projects',
  description:
    'Enterprise software projects by Vimal Govind — ERP systems, payroll engines, accounting platforms, and more built with .NET Core, SQL Server, and Azure.',
  keywords: [
    '.NET Core',
    'enterprise projects',
    'ERP',
    'SQL Server',
    'clean architecture',
    'payroll system',
    'inventory management',
    RESUME_DATA.name,
  ],
  alternates: {
    canonical: 'https://cv.hellovg.win/projects',
  },
};

export default function ProjectsPage() {
  return (
    <>
      <div className="l-row pt-8 pb-11 md:pt-14">
        <div className="l-wide">
          <h1 className="l-display l-page-title">
            Enterprise products across payroll, finance, operations, and modernization.
          </h1>
          <p className="l-lead mt-6">
            A selection of systems designed, built, modernized, and supported across ERP-heavy
            business environments.
          </p>
          <p className="l-note mt-3">Private systems; client details are sanitized.</p>
        </div>
      </div>

      <div>
        {RESUME_DATA.projects.map((project) => (
          <article
            key={project.title}
            id={projectAnchor(project)}
            className="l-row l-line print-break-avoid scroll-mt-4 py-7 last:border-b"
          >
            <p className="l-label">{project.domain}</p>
            <div className="l-main">
              <h2 className="l-entry">{project.title}</h2>
              <p className="mt-3 max-w-[36rem]">{project.description}</p>
              <p className="l-note mt-3">{project.role}.</p>
              <p className="l-note mt-1">{project.techStack.join(', ')}.</p>
            </div>
            <div className="l-fig max-[46rem]:mt-3">
              <p className="l-big">{project.brief.result}</p>
              <p className="l-note mt-1.5">{project.impact}</p>
            </div>
          </article>
        ))}
      </div>

      <section className="l-section print:hidden" aria-labelledby="example-title">
        <div className="l-row">
          <div className="l-wide">
            <h2 id="example-title" className="l-title pb-9">
              An example, from ticket to fix
            </h2>
            <ErpIssueDemo />
          </div>
        </div>
      </section>
    </>
  );
}
