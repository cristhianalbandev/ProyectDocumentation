import type { ProjectDoc } from '../types/project';

interface ProjectCardProps {
  project: ProjectDoc;
  isSelected: boolean;
  onSelect: (id: string) => void;
}

export function ProjectCard({ project, isSelected, onSelect }: ProjectCardProps) {
  return (
    <button
      type="button"
      className={`project-card ${isSelected ? 'project-card--selected' : ''}`}
      onClick={() => onSelect(project.id)}
      aria-pressed={isSelected}
    >
      <div className="project-card__badges">
        <span className={`badge badge--${project.category}`}>
          {project.category === 'professional' ? 'Professional' : 'Personal'}
        </span>
        <span className={`badge badge--${project.confidentiality}`}>
          {project.confidentiality === 'sanitized' ? 'Sanitized' : 'Public'}
        </span>
      </div>

      <h3 className="project-card__title">{project.title}</h3>
      <p className="project-card__tagline">{project.tagline}</p>

      <div className="project-card__meta">
        <span>{project.period}</span>
        <span>{project.stack.slice(0, 3).join(' · ')}</span>
      </div>
    </button>
  );
}
