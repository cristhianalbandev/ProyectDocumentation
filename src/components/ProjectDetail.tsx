import type { ProjectDoc } from '../types/project';

interface ProjectDetailProps {
  project: ProjectDoc | null;
}

export function ProjectDetail({ project }: ProjectDetailProps) {
  if (!project) {
    return (
      <section className="detail-empty" aria-label="No project selected">
        <h2>No matching project selected</h2>
        <p>
          Adjust your search query or filters in the sidebar to view project
          documentation.
        </p>
      </section>
    );
  }

  return (
    <article className="project-detail">
      <header className="project-detail__header">
        <div className="project-detail__badges">
          <span className={`badge badge--${project.category}`}>
            {project.category === 'professional' ? 'Professional' : 'Personal'}
          </span>
          <span className={`badge badge--status-${project.status}`}>
            {project.status}
          </span>
          <span className={`badge badge--${project.confidentiality}`}>
            {project.confidentiality === 'sanitized'
              ? 'NDA-Safe / Sanitized'
              : 'Public'}
          </span>
        </div>

        <h1 className="project-detail__title">{project.title}</h1>
        <p className="project-detail__tagline">{project.tagline}</p>

        <dl className="project-detail__facts">
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Domain</dt>
            <dd>{project.domain}</dd>
          </div>
          <div>
            <dt>Period</dt>
            <dd>{project.period}</dd>
          </div>
        </dl>
      </header>

      {project.confidentiality === 'sanitized' && (
        <aside className="sanitized-banner" role="note">
          <strong>Confidentiality Notice:</strong> Client identifiers,
          proprietary code, internal endpoints, and sensitive metrics have been
          omitted or generalized to respect NDA obligations.
        </aside>
      )}

      <section className="doc-section">
        <h2>Overview</h2>
        <p>{project.summary}</p>
      </section>

      <div className="doc-grid">
        <section className="doc-section doc-card">
          <h2>Problem</h2>
          <p>{project.problem}</p>
        </section>

        <section className="doc-section doc-card">
          <h2>Solution</h2>
          <p>{project.solution}</p>
        </section>
      </div>

      <section className="doc-section">
        <h2>Technology Stack</h2>
        <ul className="stack-list">
          {project.stack.map((tech) => (
            <li key={tech} className="stack-pill">
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <section className="doc-section">
        <h2>Key Outcomes</h2>
        <ul className="highlights-list">
          {project.highlights.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="doc-section">
        <h2>Architecture Decisions</h2>
        <div className="adr-list">
          {project.decisions.map((adr) => (
            <div key={adr.title} className="adr-card">
              <h3>{adr.title}</h3>
              <p>
                <strong>Context:</strong> {adr.context}
              </p>
              <p>
                <strong>Decision:</strong> {adr.decision}
              </p>
              <p>
                <strong>Outcome:</strong> {adr.outcome}
              </p>
            </div>
          ))}
        </div>
      </section>
    </article>
  );
}
