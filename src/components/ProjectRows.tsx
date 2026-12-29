import Link from 'next/link';
import type { Project } from '@/types/resume';

export function projectAnchor(project: Pick<Project, 'domain'>) {
  return project.domain.toLowerCase().replace(/\s+/g, '-');
}

/** Homepage project list: each row opens in place with a short summary. */
export function ProjectRows({ projects }: { projects: readonly Project[] }) {
  return (
    <div>
      {projects.map((project) => (
        <details key={project.title} className="project-row">
          <summary className="l-row">
            <span className="l-label">{project.domain}</span>
            <span className="l-entry">{project.brief.title}</span>
            <span className="l-fig l-big">{project.brief.result}</span>
          </summary>
          <div className="l-row pb-7">
            <div className="l-main">
              <p className="max-w-[36rem]">{project.brief.summary}</p>
              <p className="l-note mt-2.5">
                {project.role}. {project.techStack.join(', ')}.
              </p>
              <Link
                className="l-link mt-3 inline-block"
                href={`/projects#${projectAnchor(project)}`}
              >
                Full project details<span className="sr-only">: {project.brief.title}</span>
              </Link>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
